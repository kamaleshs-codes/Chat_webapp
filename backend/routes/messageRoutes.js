const express = require("express");
const router = express.Router();
const { sendMessage, getMessages } = require("../controllers/messageController");
const { protect } = require("../middleware/authMiddleware");

// POST /api/messages -> save a new message
router.post("/", protect, sendMessage);

// GET /api/messages/:userId -> get conversation history with a specific user
router.get("/:userId", protect, getMessages);

module.exports = router;
