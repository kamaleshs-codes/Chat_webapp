const { Server } = require("socket.io");

const onlineUsers = {};

const initSocket = (httpServer) => {
  const io = new Server(httpServer, {
    cors: {
      origin: process.env.CLIENT_URL,
      credentials: true,
    },
  });

  io.on("connection", (socket) => {
    console.log("New socket connected:", socket.id);

    socket.on("addUser", (userId) => {
      onlineUsers[userId] = socket.id;

      io.emit("getOnlineUsers", Object.keys(onlineUsers));
    });

    socket.on("sendMessage", ({ receiverId, message }) => {
      const receiverSocketId = onlineUsers[receiverId];

      if (receiverSocketId) {
        io.to(receiverSocketId).emit("receiveMessage", message);
      }
    });

    socket.on("disconnect", () => {
      console.log("Socket disconnected:", socket.id);

      for (const userId in onlineUsers) {
        if (onlineUsers[userId] === socket.id) {
          delete onlineUsers[userId];
          break;
        }
      }

      io.emit("getOnlineUsers", Object.keys(onlineUsers));
    });
  });

  return io;
};

module.exports = initSocket;
