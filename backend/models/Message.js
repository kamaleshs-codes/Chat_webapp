const mongoose = require("mongoose");

// Every message document stores who sent it, who it's for, and the text.
// We use "ref" so Mongoose can later .populate() these fields with
// full user data (username, profile picture, etc.) if we need it.
const messageSchema = new mongoose.Schema(
  {
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    receiver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    text: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true, // createdAt tells us when the message was sent
  }
);

// This index makes it fast to fetch a conversation between two specific users
messageSchema.index({ sender: 1, receiver: 1 });

module.exports = mongoose.model("Message", messageSchema);
