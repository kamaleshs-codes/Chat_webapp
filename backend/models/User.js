const mongoose = require("mongoose");

// This schema defines what a "User" document looks like in MongoDB.
// Every field here becomes a column-like property on each user document.
const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true, // Stored as a bcrypt HASH, never plain text
    },
    about: {
      type: String,
      default: "Hey there! I am using ChatApp.",
    },
    profilePicture: {
      type: String,
      default: "", // We'll store a URL/path here later
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt fields
  },
);

module.exports = mongoose.model("User", userSchema);
