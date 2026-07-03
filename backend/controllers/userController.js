const bcrypt = require("bcryptjs");
const User = require("../models/User");

// @route   GET /api/users
// @access  Private
// Returns every user EXCEPT the currently logged-in one (for the sidebar list)
const getUsers = async (req, res) => {
  try {
    const users = await User.find({ _id: { $ne: req.user._id } }).select("-password");
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route   GET /api/users/search?query=abc
// @access  Private
// Simple case-insensitive search by username
const searchUsers = async (req, res) => {
  try {
    const { query } = req.query;

    const users = await User.find({
      _id: { $ne: req.user._id },
      username: { $regex: query, $options: "i" }, // "i" = case-insensitive
    }).select("-password");

    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route   PUT /api/users/profile
// @access  Private
// Updates only the fields the user actually sent (partial update)
const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const { username, email, about, profilePicture, password } = req.body;

    if (username) user.username = username;
    if (email) user.email = email;
    if (about) user.about = about;
    if (profilePicture) user.profilePicture = profilePicture;

    // Only re-hash and update password if a new one was provided
    if (password) {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(password, salt);
    }

    const updatedUser = await user.save();

    res.status(200).json({
      _id: updatedUser._id,
      username: updatedUser.username,
      email: updatedUser.email,
      about: updatedUser.about,
      profilePicture: updatedUser.profilePicture,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getUsers, searchUsers, updateProfile };
