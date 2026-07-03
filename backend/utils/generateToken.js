const jwt = require("jsonwebtoken");

// Creates a signed JWT containing the user's ID.
// This token is what the frontend stores and sends back on every
// request to prove "I am this logged-in user."
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: "30d", // Token stays valid for 30 days
  });
};

module.exports = generateToken;
