const express = require("express");
const router = express.Router();
const { getUsers, searchUsers, updateProfile } = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");

// Every route below requires a valid JWT (protect middleware runs first)

// GET /api/users -> all users except me
router.get("/", protect, getUsers);

// GET /api/users/search?query=... -> search users by username
router.get("/search", protect, searchUsers);

// PUT /api/users/profile -> update my own profile
router.put("/profile", protect, updateProfile);

module.exports = router;
