import { formatTime } from "../utils/formatTime";

// isOwnMessage decides which side of the chat this bubble appears on,
// and which color it gets - a common WhatsApp/Messenger style pattern.
const MessageBubble = ({ message, isOwnMessage }) => {
  return (
    <div
      className={`flex mb-4 ${isOwnMessage ? "justify-end" : "justify-start"}`}>
      <div
        className={`
        max-w-[75%]
        lg:max-w-[65%]
        px-5
        py-3
        rounded-3xl
        shadow-sm
        transition-all
        duration-200
        ${
          isOwnMessage
            ? "bg-primary text-white rounded-br-md"
            : "bg-card text-text border border-accent/30 rounded-bl-md"
        }
      `}>
        {/* Message */}
        <p className='text-[15px] leading-6 break-words whitespace-pre-wrap'>
          {message.text}
        </p>

        {/* Time */}
        <div className='flex justify-end mt-2'>
          <span
            className={`text-[11px] ${
              isOwnMessage ? "text-white/80" : "text-text/50"
            }`}>
            {formatTime(message.createdAt)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
