const jwt = require("jsonwebtoken");

function messengerAuth(req, res, next) {
  const authHeader = req.headers.authorization || "";
  const [scheme, token] = authHeader.split(" ");

  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ success: false, message: "Messenger authentication required." });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded.messengerUserId) throw new Error("Invalid messenger token");
    req.messengerUserId = decoded.messengerUserId;
    next();
  } catch {
    return res.status(401).json({ success: false, message: "Token expired or invalid." });
  }
}

module.exports = messengerAuth;
