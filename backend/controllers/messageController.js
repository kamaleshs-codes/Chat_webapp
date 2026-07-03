const Message = require("../models/Message");

// @route   POST /api/messages
// @access  Private
// Saves a new message to the database.
// NOTE: The actual real-time delivery happens via Socket.IO (socket/socket.js).
// This REST endpoint's job is only to PERSIST the message so it survives refreshes.
const sendMessage = async (req, res) => {
  try {
    const { receiverId, text } = req.body;

    if (!receiverId || !text) {
      return res.status(400).json({ message: "Receiver and text are required" });
    }

    const message = await Message.create({
      sender: req.user._id,
      receiver: receiverId,
      text,
    });

    res.status(201).json(message);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route   GET /api/messages/:userId
// @access  Private
// Fetches the full conversation history between the logged-in user
// and the user specified by :userId, sorted oldest -> newest.
const getMessages = async (req, res) => {
  try {
    const { userId } = req.params;
    const myId = req.user._id;

    const messages = await Message.find({
      $or: [
        { sender: myId, receiver: userId },
        { sender: userId, receiver: myId },
      ],
    }).sort({ createdAt: 1 }); // 1 = ascending (oldest first)

    res.status(200).json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { sendMessage, getMessages };
