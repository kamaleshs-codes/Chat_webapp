import { useState } from "react";
import { FiSend } from "react-icons/fi";

const MessageInput = ({ onSend }) => {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return; // Don't send empty messages
    onSend(text);
    setText(""); // Clear the box after sending
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-2 p-3 border-t border-accent/20 bg-card"
    >
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type a message..."
        className="flex-1 bg-background border border-accent/30 rounded-full px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
      />
      <button
        type="submit"
        className="bg-primary text-white p-3 rounded-full hover:opacity-90 disabled:opacity-50"
        disabled={!text.trim()}
      >
        <FiSend />
      </button>
    </form>
  );
};

export default MessageInput;
