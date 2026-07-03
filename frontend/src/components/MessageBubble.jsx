import { formatTime } from "../utils/formatTime";

// isOwnMessage decides which side of the chat this bubble appears on,
// and which color it gets - a common WhatsApp/Messenger style pattern.
const MessageBubble = ({ message, isOwnMessage }) => {
  return (
    <div className={`flex mb-3 ${isOwnMessage ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-xs md:max-w-md px-4 py-2 rounded-2xl ${
          isOwnMessage
            ? "bg-primary text-white rounded-br-sm"
            : "bg-card text-text border border-accent/20 rounded-bl-sm"
        }`}
      >
        <p className="text-sm break-words">{message.text}</p>
        <span className="text-[10px] opacity-70 block text-right mt-1">
          {formatTime(message.createdAt)}
        </span>
      </div>
    </div>
  );
};

export default MessageBubble;
