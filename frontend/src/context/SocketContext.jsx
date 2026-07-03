import { createContext, useState, useEffect, useContext, useRef } from "react";
import { io } from "socket.io-client";
import { AuthContext } from "./AuthContext";

// This context holds ONE shared socket connection for the whole app,
// plus the live list of online user IDs. Any component (Sidebar,
// ChatWindow) can read from this instead of creating its own connection.
export const SocketContext = createContext();

export const SocketProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [onlineUsers, setOnlineUsers] = useState([]);
  // useRef (not useState) because the socket instance itself doesn't
  // need to trigger re-renders when it changes - we just need a stable
  // reference to it across renders.
  const socketRef = useRef(null);

  useEffect(() => {
    // Only connect once we actually have a logged-in user.
    if (!user) {
      // If user logs out, make sure any old connection is closed.
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
      }
      return;
    }

    // Open the connection to our backend Socket.IO server.
    const socket = io(import.meta.env.VITE_SOCKET_URL);
    socketRef.current = socket;

    // Tell the server "I am online, and here is my userId" so it can
    // map my userId -> this socket connection.
    socket.emit("addUser", user._id);

    // Listen for the server's broadcast of who is currently online.
    socket.on("getOnlineUsers", (userIds) => {
      setOnlineUsers(userIds);
    });

    // Cleanup: runs when the component unmounts OR before this effect
    // re-runs (e.g. if user changes). Prevents duplicate connections.
    return () => {
      socket.disconnect();
    };
  }, [user]);

  return (
    <SocketContext.Provider value={{ socket: socketRef.current, onlineUsers }}>
      {children}
    </SocketContext.Provider>
  );
};
