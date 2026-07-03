// Converts a timestamp like "2024-06-01T14:32:00Z" into "2:32 PM"
export const formatTime = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};
