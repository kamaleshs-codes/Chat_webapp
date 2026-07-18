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
      className='flex items-center gap-4 px-6 py-4 bg-card border-t-2 border-accent/20'>
      {/* Message Input */}
      <div
        className='
        flex-1
        flex
        items-center
        h-14
        px-5
        rounded-2xl
        border-2
        border-text
        bg-background
        transition-all
        duration-300
        focus-within:border-primary
        focus-within:ring-1
        focus-within:ring-primary/10
      '>
        <input
          type='text'
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder='Write your message...'
          className='
          w-full
          bg-transparent
          outline-none
          text-text
          text-[15px]
          font-medium
          placeholder:text-text/50
          placeholder:font-medium
        '
        />
      </div>

      {/* Send Button */}
      <button
        type='submit'
        disabled={!text.trim()}
        className='
        w-14
        h-14
        flex
        items-center
        justify-center
        rounded-2xl
        bg-primary
        text-white
        shadow-md
        transition-all
        duration-300
        hover:scale-105
        hover:shadow-lg
        active:scale-95
        disabled:opacity-50
        disabled:cursor-not-allowed
        disabled:hover:scale-100
      '>
        <FiSend size={20} />
      </button>
    </form>
  );
};

export default MessageInput;
