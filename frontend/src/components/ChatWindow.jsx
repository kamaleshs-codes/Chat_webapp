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
    socket?.emit("sendMessage", {
      receiverId: selectedUser._id,
      message: savedMessage,
    });
  };

  if (!selectedUser) {
    return (
      <div className='flex flex-1 items-center justify-center bg-background px-8 py-4'>
        <div className='max-w-md text-center'>
          {/* Chat Icon */}
          <div className='mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 border-2 border-primary/20'>
            <svg
              xmlns='http://www.w3.org/2000/svg'
              className='h-12 w-12 text-primary'
              fill='none'
              viewBox='0 0 24 24'
              stroke='currentColor'
              strokeWidth={2}>
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                d='M8 10h8M8 14h5m7-2c0 4.418-4.03 8-9 8a9.9 9.9 0 01-4-.8L3 20l1.1-3.3A7.7 7.7 0 013 12c0-4.418 4.03-8 9-8s9 3.582 9 8z'
              />
            </svg>
          </div>

          {/* Title */}
          <h2 className='text-3xl font-bold text-text'>Welcome to NexChat</h2>

          {/* Description */}
          <p className='mt-4 text-base leading-7 text-text/60'>
            Select a conversation from the sidebar to start chatting with your
            friends and colleagues in real time.
          </p>

          {/* Tip */}
          <div className='mt-8 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-5 py-3'>
            <span className='text-xl'>💬</span>
            <span className='text-sm font-medium text-text/70'>
              Choose a chat to begin your conversation.
            </span>
          </div>
        </div>
      </div>
    );
  }

  const isOnline = onlineUsers.includes(selectedUser._id);

  return (
    <div className='flex flex-col h-full bg-background'>
      {/* ================= Chat Header ================= */}
      <div className='flex items-center justify-between px-6 py-4 bg-card border-b-2 border-accent/30 shadow-sm'>
        <div className='flex items-center gap-4'>
          {/* Avatar */}
          <div className='relative'>
            <div className='w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center text-lg font-bold shadow-md'>
              {selectedUser.username.charAt(0).toUpperCase()}
            </div>

            {isOnline && (
              <span className='absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-green-500 border-2 border-card'></span>
            )}
          </div>

          {/* User Details */}
          <div>
            <h2 className='text-lg font-semibold text-text'>
              {selectedUser.username}
            </h2>

            <p
              className={`text-sm font-medium ${
                isOnline ? "text-green-500" : "text-text/60"
              }`}>
              {isOnline ? "Online" : "Offline"}
            </p>
          </div>
        </div>
      </div>

      {/* ================= Messages ================= */}
      <div className='flex-1 overflow-y-auto px-6 py-5 bg-background'>
        {messages.map((msg) => (
          <MessageBubble
            key={msg._id}
            message={msg}
            isOwnMessage={msg.sender === user._id}
          />
        ))}

        <div ref={bottomRef}></div>
      </div>

      {/* ================= Footer ================= */}
      <div className='bg-card border-t-2 border-accent/20 px-5 py-4'>
        <MessageInput onSend={handleSend} />
      </div>
    </div>
  );
};

export default ChatWindow;
