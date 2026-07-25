const express = require("express");
const router = express.Router();
const { getUsers, searchUsers, updateProfile } = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");

router.get("/", protect, getUsers);

router.get("/search", protect, searchUsers);

router.put("/profile", protect, updateProfile);

module.exports = router;
