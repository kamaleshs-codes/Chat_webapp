const jwt = require("jsonwebtoken");
const User = require("../models/User");

// This middleware runs BEFORE any protected route handler.
// It checks the Authorization header for a valid JWT.
// If valid, it attaches the logged-in user to req.user
// so every controller after this can access req.user directly.
const protect = async (req, res, next) => {
  let token;

  // Frontend sends token as: Authorization: Bearer <token>
  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.startsWith("Bearer")) {
    try {
      // Extract just the token part (after "Bearer ")
      token = authHeader.split(" ")[1];

      // Verify the token using our secret key.
      // If it's invalid/expired, this throws an error automatically.
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Find the user by the ID stored inside the token.
      // .select("-password") excludes the password hash from the result.
      req.user = await User.findById(decoded.id).select("-password");

      if (!req.user) {
        return res.status(401).json({ message: "User not found" });
      }

      next(); // Everything checks out, move on to the actual route handler
    } catch (error) {
      return res.status(401).json({ message: "Not authorized, invalid token" });
    }
  } else {
    return res.status(401).json({ message: "Not authorized, no token" });
  }
};

module.exports = { protect };
