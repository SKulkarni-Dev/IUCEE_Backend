const express = require("express");
const router = express.Router();
const messengerAuth = require("../middleware/messengerAuth");
const controller = require("../controllers/messengerController");

router.post("/signup", controller.signup);
router.post("/login", controller.login);

router.get("/users", messengerAuth, controller.users);
router.get("/unread", messengerAuth, controller.unreadCount);
router.get("/messages/:userId", messengerAuth, controller.conversation);
router.post("/messages/:userId", messengerAuth, controller.sendMessage);

module.exports = router;
