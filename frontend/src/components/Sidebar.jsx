import { useState, useEffect, useContext } from "react";
import { FiSearch } from "react-icons/fi";
// import NexChatIcon from "../assets/nexchat-icon.ico";
// import NexChatLogo from "../assets/nexchat-logo.png";
import NexChatLogo from "../assets/nexchat-img.png";
import api from "../services/api";
import { SocketContext } from "../context/SocketContext";

// Sidebar shows the full user list, highlights who's online, and lets
// the parent (Chat page) know which user was clicked so it can open
// that conversation in the middle column.
const Sidebar = ({ selectedUser, onSelectUser }) => {
  const { onlineUsers } = useContext(SocketContext);
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // Load the full user list once when the sidebar mounts
  useEffect(() => {
    const fetchUsers = async () => {
      const { data } = await api.get("/users");
      setUsers(data);
    };
    fetchUsers();
  }, []);

  // Debounced-free simple search: whenever searchTerm changes, ask the
  // backend to search. If search box is empty, reload the full list.
  useEffect(() => {
    const search = async () => {
      if (searchTerm.trim() === "") {
        const { data } = await api.get("/users");
        setUsers(data);
        return;
      }
      const { data } = await api.get(`/users/search?query=${searchTerm}`);
      setUsers(data);
    };

    // Small delay so we don't fire a request on every single keystroke
    const timeout = setTimeout(search, 300);
    return () => clearTimeout(timeout);
  }, [searchTerm]);

  return (
    <div className='h-full flex flex-col bg-card text-text border-r border-accent/20'>
      {/* ===== Sidebar Header ===== */}
      <div className='px-4 py-6 border-b-2 border-accent/40 bg-card'>
        <div className='flex justify-center'>
          <img
            src={NexChatLogo}
            alt='NexChat Logo'
            draggable={false}
            className='w-full h-auto object-contain select-none'
          />
        </div>
        <p className='mt-3 text-center text-sm font-semibold tracking-widest uppercase text-text/70'>
          Connect • Chat • Collaborate
        </p>
      </div>
      {/* ===== Search ===== */}
      <div className='px-4 py-4'>
        <div
          className='
      flex items-center
      gap-3
      px-4
      h-12
      rounded-xl
      border-2 border-accent/20
      bg-background
      transition-all duration-200
      focus-within:border-primary
      focus-within:shadow-lg
      focus-within:shadow-primary/20
    '>
          <FiSearch size={20} className='text-text/50' />

          <input
            type='text'
            placeholder='Search conversations...'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className='
        flex-1
        bg-transparent
        outline-none
        text-sm
        placeholder:text-text/40
      '
          />
        </div>
      </div>

      {/* User list */}
      <div className='flex-1 overflow-y-auto'>
        {users.map((u) => {
          const isOnline = onlineUsers.includes(u._id);
          const isSelected = selectedUser?._id === u._id;

          return (
            <button
              key={u._id}
              onClick={() => onSelectUser(u)}
              className={`w-full flex items-center gap-3 p-3 text-left hover:bg-accent/10 transition ${
                isSelected ? "bg-accent/20" : ""
              }`}>
              <div className='relative'>
                <div className='w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-semibold'>
                  {u.username.charAt(0).toUpperCase()}
                </div>
                {/* Small green dot shows online status */}
                {isOnline && (
                  <span className='absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-card rounded-full' />
                )}
              </div>
              <div>
                <p className='font-medium'>{u.username}</p>
                <p className='text-xs text-text/60'>
                  {isOnline ? "Online" : "Offline"}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Sidebar;
