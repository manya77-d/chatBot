const express = require("express");
const router = express.Router();
const Chat = require("../models/Chat");
const authMiddleware = require("../src/utils/authMiddleware");

router.get("/", authMiddleware, async (req, res) => {
  const chats = await Chat.find({ user: req.userId }).sort({ createdAt: -1 });
  res.json(chats);
});

module.exports = router;
