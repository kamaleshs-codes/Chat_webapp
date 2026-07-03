const { Server } = require("socket.io");

// ── WHAT IS SOCKET.IO? ─────────────────────────────────────────────
// REST APIs (Express routes) are "request -> response" and then the
// connection closes. That's fine for CRUD, but useless for a chat app
// where User B needs to see User A's message the INSTANT it's sent,
// without refreshing the page.
//
// Socket.IO keeps a persistent, two-way connection open between the
// browser and the server. Either side can "emit" (send) an event to
// the other side at any time, and the other side "listens" for it.
// ────────────────────────────────────────────────────────────────────

// This object tracks who is currently online.
// Shape: { userId: socketId }
// We need this because a user's socket ID changes every time they
// reconnect (refresh page, reopen tab), but their userId stays the same.
// This lets us look up "which socket connection belongs to user X?"
// so we can send THAT specific user a message.
const onlineUsers = {};

// This function is called once from server.js, right after the HTTP
// server is created. It attaches Socket.IO on top of that same server.
const initSocket = (httpServer) => {
  const io = new Server(httpServer, {
    cors: {
      origin: process.env.CLIENT_URL,
      credentials: true,
    },
  });

  // ── CONNECTION EVENT ─────────────────────────────────────────────
  // This fires automatically for EVERY client that connects,
  // similar to how app.get("/") fires for every GET request to "/".
  // "socket" here represents ONE single connected browser tab/user.
  io.on("connection", (socket) => {
    console.log("New socket connected:", socket.id);

    // ── USER GOES ONLINE ───────────────────────────────────────────
    // Right after connecting, the frontend immediately emits "addUser"
    // with the logged-in user's Mongo _id. We map that userId to this
    // specific socket.id so we know how to reach them later.
    socket.on("addUser", (userId) => {
      onlineUsers[userId] = socket.id;

      // Tell EVERY connected client the updated online users list.
      // io.emit() (no target) broadcasts to ALL connected sockets.
      io.emit("getOnlineUsers", Object.keys(onlineUsers));
    });

    // ── SENDING A MESSAGE ───────────────────────────────────────────
    // The sender's frontend emits "sendMessage" with who it's for
    // and the message content, AFTER the message has already been
    // saved to MongoDB via the REST API (POST /api/messages).
    // Socket.IO's only job here is INSTANT DELIVERY, not storage.
    socket.on("sendMessage", ({ receiverId, message }) => {
      const receiverSocketId = onlineUsers[receiverId];

      // Only push it live if the receiver is actually online right now.
      // If they're offline, they'll simply see it next time they fetch
      // message history from the database - no message is lost.
      if (receiverSocketId) {
        // socket.to(id).emit sends the event to ONE specific socket only,
        // unlike io.emit() which goes to everyone.
        io.to(receiverSocketId).emit("receiveMessage", message);
      }
    });

    // ── DISCONNECT ───────────────────────────────────────────────────
    // Fires automatically when a tab closes, refreshes, or loses connection.
    socket.on("disconnect", () => {
      console.log("Socket disconnected:", socket.id);

      // Find which userId owned this socket.id and remove them
      // from our onlineUsers tracker.
      for (const userId in onlineUsers) {
        if (onlineUsers[userId] === socket.id) {
          delete onlineUsers[userId];
          break;
        }
      }

      // Broadcast the updated online list so everyone's UI stays accurate.
      io.emit("getOnlineUsers", Object.keys(onlineUsers));
    });
  });

  return io;
};

module.exports = initSocket;
