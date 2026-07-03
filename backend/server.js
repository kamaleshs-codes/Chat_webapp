const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const http = require("http");

const connectDB = require("./config/db");
const initSocket = require("./socket/socket");
const { errorHandler } = require("./middleware/errorMiddleware");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const messageRoutes = require("./routes/messageRoutes");

const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
// Load environment variables from .env into process.env
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Allows our frontend (running on a different port) to call this API
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));

// Parses incoming JSON request bodies into req.body
app.use(express.json());

// Simple health check route
app.get("/", (req, res) => {
  res.send("Chat App API is running...");
});

// Mount our route groups
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/messages", messageRoutes);

// Error handler must be registered LAST, after all routes
app.use(errorHandler);

// ── WHY http.createServer(app) INSTEAD OF app.listen() DIRECTLY? ────
// Socket.IO needs to attach itself to the raw HTTP server, not just
// the Express app. Express is actually just a request handler function
// that we plug into Node's built-in http server. Normally app.listen()
// does this wrapping for us invisibly - here we do it manually so we
// can also hand the SAME server instance to Socket.IO below.
const httpServer = http.createServer(app);

// Attach Socket.IO to the same server that Express is using
initSocket(httpServer);

const PORT = process.env.PORT || 5000;

// Note: we call httpServer.listen(), NOT app.listen(), now that
// Socket.IO is riding along on the same server.
httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
