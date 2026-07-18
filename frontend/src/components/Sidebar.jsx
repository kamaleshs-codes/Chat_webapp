import { useState, useEffect, useContext } from "react";
import { FiSearch } from "react-icons/fi";
// import NexChatIcon from "../assets/nexchat-icon.ico";
// import NexChatLogo from "../assets/nexchat-logo.png";
import NexChatLogo from "../assets/brandlogo.png";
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
    <div className='h-full flex flex-col bg-card text-text border-r-2 border-accent/30 shadow-[10px_0_25px_rgba(0,0,0,0.12)]'>
      {/* ================= Header ================= */}
      <div className='px-5 py-6 border-b-2 border-accent'>
        <div className='flex justify-center'>
          <img
            src={NexChatLogo}
            alt='NexChat Logo'
            draggable={false}
            className='w-full h-auto object-contain select-none'
          />
        </div>

        <p className='mt-3 text-center text-sm font-semibold tracking-[0.25em] uppercase text-text/70'>
          Connect • Chat • Collaborate
        </p>
      </div>

      {/* ================= Search ================= */}
      <div className='px-4 py-5'>
        <div
          className='
          flex
          items-center
          gap-3
          h-14
          px-4
          rounded-2xl
          border
          border-text
          bg-background
          transition-all
          duration-300
          focus-within:border-primary
          focus-within:ring-2
          focus-within:ring-primary/10
        '>
          <FiSearch size={20} className='text-text/60' />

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
            font-medium
            placeholder:font-semibold
            placeholder:text-text/45
          '
          />
        </div>
      </div>

      {/* ================= Conversations ================= */}

      <div className='px-4 mb-2'>
        <h3 className='text-xs uppercase tracking-[0.2em] font-bold text-text/50'>
          Conversations
        </h3>
      </div>

      <div className='flex-1 overflow-y-auto px-2 pb-3'>
        {users.map((u) => {
          const isOnline = onlineUsers.includes(u._id);
          const isSelected = selectedUser?._id === u._id;

          return (
            <button
              key={u._id}
              onClick={() => onSelectUser(u)}
              className={`
              w-full
              flex
              items-center
              gap-4
              px-4
              py-3
              mb-2
              rounded-2xl
              text-left
              transition-all
              duration-300
              hover:bg-primary/10
              hover:scale-[1.01]
              ${
                isSelected
                  ? "bg-secondary text-background border border-primary/40 shadow-md"
                  : "border border-text "
              }
            `}>
              {/* Avatar */}
              <div className='relative'>
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold ${isSelected ? "bg-background text-text" : "bg-primary text-text"}`}>
                  {u.username.charAt(0).toUpperCase()}
                </div>

                {isOnline && (
                  <span className='absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-green-500 border-2 border-card'></span>
                )}
              </div>

              {/* User Details */}

              <div className='flex-1 overflow-hidden'>
                <h4 className='font-semibold truncate'>{u.username}</h4>

                <p className='text-xs font-semibold'>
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
