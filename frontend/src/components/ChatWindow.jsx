import { useState, useEffect, useRef, useContext } from "react";
import api from "../services/api";
import { AuthContext } from "../context/AuthContext";
import { SocketContext } from "../context/SocketContext";
import MessageBubble from "./MessageBubble";
import MessageInput from "./MessageInput";

const ChatWindow = ({ selectedUser }) => {
  const { user } = useContext(AuthContext);
  const { socket, onlineUsers } = useContext(SocketContext);
  const [messages, setMessages] = useState([]);

  // A ref to an empty div at the very bottom of the message list.
  // Scrolling this into view is the simplest way to achieve auto-scroll.
  const bottomRef = useRef(null);

  // Load message history whenever the selected conversation changes
  useEffect(() => {
    if (!selectedUser) return;

    const fetchMessages = async () => {
      const { data } = await api.get(`/messages/${selectedUser._id}`);
      setMessages(data);
    };

    fetchMessages();
  }, [selectedUser]);

  // Listen for incoming real-time messages via Socket.IO.
  // This effect re-runs if `socket` or `selectedUser` changes so the
  // listener always has the CURRENT selectedUser, avoiding stale data.
  useEffect(() => {
    if (!socket) return;

    const handleReceiveMessage = (message) => {
      // Only add it to the visible chat if it belongs to the
      // conversation currently open on screen.
      if (selectedUser && message.sender === selectedUser._id) {
        setMessages((prev) => [...prev, message]);
      }
    };

    socket.on("receiveMessage", handleReceiveMessage);

    // Cleanup: remove this exact listener before the effect re-runs,
    // otherwise old listeners pile up and messages get duplicated.
    return () => {
      socket.off("receiveMessage", handleReceiveMessage);
    };
  }, [socket, selectedUser]);

  // Auto-scroll to the newest message every time the list updates
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (text) => {
    // Step 1: Save the message permanently via the REST API
    const { data: savedMessage } = await api.post("/messages", {
      receiverId: selectedUser._id,
      text,
    });

    // Step 2: Show it immediately in my own chat window
    setMessages((prev) => [...prev, savedMessage]);

    // Step 3: Push it live to the other user via Socket.IO, if online
    socket?.emit("sendMessage", { receiverId: selectedUser._id, message: savedMessage });
  };

  if (!selectedUser) {
    return (
      <div className="flex items-center justify-center pt-5 bg-background text-text/50">
         Select a conversation from ChatBox to start chatting
      </div>
    );
  }

  const isOnline = onlineUsers.includes(selectedUser._id);

  return (
    <div className="flex flex-col bg-background">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b border-accent/20 bg-card">
        <div className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center font-semibold">
          {selectedUser.username.charAt(0).toUpperCase()}
        </div>
        <div>
          <p className="font-medium text-text">{selectedUser.username}</p>
          <p className="text-xs text-text/60">{isOnline ? "Online" : "Offline"}</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4">
        {messages.map((msg) => (
          <MessageBubble
            key={msg._id}
            message={msg}
            isOwnMessage={msg.sender === user._id}
          />
        ))}
        {/* Invisible anchor element we scroll to on new messages */}
        <div ref={bottomRef} />
      </div>

      <MessageInput onSend={handleSend} />
    </div>
  );
};

export default ChatWindow;
