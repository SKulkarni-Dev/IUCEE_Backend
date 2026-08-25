const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const MessengerUser = require("../models/MessengerUser");
const Message = require("../models/Message");
const { encryptMessage, decryptMessage } = require("../utils/messageCrypto");
const { sendMessageNotificationEmail } = require("../utils/messageEmailService");

function makeToken(userId) {
  return jwt.sign({ messengerUserId: userId.toString() }, process.env.JWT_SECRET, { expiresIn: "7d" });
}

function publicUser(user) {
  return { id: user._id, name: user.name, email: user.email, avatar: user.avatar || "" };
}

exports.signup = async (req, res) => {
  try {
    const { name, email, password, avatar = "" } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: "Name, email and password are required." });
    }
    if (password.length < 6) {
      return res.status(400).json({ success: false, message: "Password must be at least 6 characters." });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existing = await MessengerUser.findOne({ email: normalizedEmail });
    if (existing) return res.status(409).json({ success: false, message: "Account already exists." });

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await MessengerUser.create({ name: name.trim(), email: normalizedEmail, passwordHash, avatar });

    res.status(201).json({ success: true, token: makeToken(user._id), user: publicUser(user) });
  } catch (error) {
    console.error("Messenger signup error:", error);
    res.status(500).json({ success: false, message: "Unable to create messenger account." });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await MessengerUser.findOne({ email: String(email || "").trim().toLowerCase() });
    if (!user || !(await bcrypt.compare(password || "", user.passwordHash))) {
      return res.status(401).json({ success: false, message: "Invalid email or password." });
    }
    res.json({ success: true, token: makeToken(user._id), user: publicUser(user) });
  } catch (error) {
    console.error("Messenger login error:", error);
    res.status(500).json({ success: false, message: "Unable to login." });
  }
};

exports.users = async (req, res) => {
  try {
    const q = String(req.query.search || "").trim();
    const filter = {
      _id: { $ne: req.messengerUserId },
      ...(q ? { $or: [{ name: new RegExp(q, "i") }, { email: new RegExp(q, "i") }] } : {})
    };
    const users = await MessengerUser.find(filter).select("name email avatar").limit(50);
    res.json({ success: true, users: users.map(publicUser) });
  } catch (error) {
    console.error("Messenger users error:", error);
    res.status(500).json({ success: false, message: "Unable to load users." });
  }
};

exports.sendMessage = async (req, res) => {
  try {
    const receiver = await MessengerUser.findById(req.params.userId);
    const text = String(req.body.text || "").trim();

    if (!receiver) return res.status(404).json({ success: false, message: "Receiver not found." });
    if (!text) return res.status(400).json({ success: false, message: "Message cannot be empty." });
    if (text.length > 5000) return res.status(400).json({ success: false, message: "Message is too long." });

    const encrypted = encryptMessage(text);
    const message = await Message.create({
      sender: req.messengerUserId,
      receiver: receiver._id,
      ...encrypted
    });

    const sender = await MessengerUser.findById(req.messengerUserId).select("name");
    try {
      await sendMessageNotificationEmail({
        recipientName: receiver.name,
        recipientEmail: receiver.email,
        senderName: sender.name
      });
    } catch (emailError) {
      console.error("Message notification email failed:", emailError.message);
    }

    res.status(201).json({
      success: true,
      message: {
        id: message._id,
        sender: message.sender,
        receiver: message.receiver,
        text,
        createdAt: message.createdAt,
        readAt: message.readAt
      }
    });
  } catch (error) {
    console.error("Messenger send error:", error);
    res.status(500).json({ success: false, message: "Unable to send message." });
  }
};

exports.conversation = async (req, res) => {
  try {
    const otherUser = await MessengerUser.findById(req.params.userId);
    if (!otherUser) return res.status(404).json({ success: false, message: "User not found." });

    const messages = await Message.find({
      $or: [
        { sender: req.messengerUserId, receiver: otherUser._id },
        { sender: otherUser._id, receiver: req.messengerUserId }
      ]
    }).sort({ createdAt: 1 });

    const unreadIds = messages
      .filter(m => m.receiver.toString() === req.messengerUserId.toString() && !m.readAt)
      .map(m => m._id);

    if (unreadIds.length) {
      await Message.updateMany({ _id: { $in: unreadIds } }, { $set: { readAt: new Date() } });
    }

    res.json({
      success: true,
      messages: messages.map(m => ({
        id: m._id,
        sender: m.sender,
        receiver: m.receiver,
        text: decryptMessage(m),
        createdAt: m.createdAt,
        readAt: m.readAt || (unreadIds.some(id => id.toString() === m._id.toString()) ? new Date() : null)
      }))
    });
  } catch (error) {
    console.error("Messenger conversation error:", error);
    res.status(500).json({ success: false, message: "Unable to load conversation." });
  }
};

exports.unreadCount = async (req, res) => {
  try {
    const count = await Message.countDocuments({ receiver: req.messengerUserId, readAt: null });
    res.json({ success: true, unread: count });
  } catch (error) {
    console.error("Messenger unread error:", error);
    res.status(500).json({ success: false, message: "Unable to load unread count." });
  }
};
