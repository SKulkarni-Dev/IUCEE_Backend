const axios = require("axios");

async function sendMessageNotificationEmail({ recipientName, recipientEmail, senderName }) {
  if (!process.env.BREVO_API_KEY) {
    console.warn("BREVO_API_KEY is not configured; skipping message notification email.");
    return;
  }

  await axios.post(
    "https://api.brevo.com/v3/smtp/email",
    {
      sender: {
        name: "IUCEE Messenger",
        email: process.env.EMAIL_USER || "kletechiucee26@gmail.com"
      },
      to: [{ email: recipientEmail, name: recipientName }],
      subject: "You received a new IUCEE Messenger message",
      htmlContent: `
        <div style="font-family:Arial,sans-serif;padding:30px;background:#f5f5f5;">
          <div style="max-width:600px;margin:auto;background:#fff;border-radius:10px;padding:30px;">
            <h2 style="color:#2563eb;">New message</h2>
            <p>Hi <b>${escapeHtml(recipientName)}</b>,</p>
            <p><b>${escapeHtml(senderName)}</b> sent you a new message on IUCEE Messenger.</p>
            <p>Log in to Messenger to read and reply to it.</p>
            <p style="color:#777;font-size:12px;">For privacy, the message content is not included in this email.</p>
          </div>
        </div>
      `
    },
    {
      headers: {
        "api-key": process.env.BREVO_API_KEY,
        "Content-Type": "application/json"
      }
    }
  );
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[ch]));
}

module.exports = { sendMessageNotificationEmail };
