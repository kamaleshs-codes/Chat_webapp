import { useState, useEffect, useContext } from "react";
import { FiSearch, FiMessageSquare } from "react-icons/fi";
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
    <div className="h-full flex flex-col bg-card text-text border-r border-accent/20">
      {/* Logo */}
      <div className="flex items-center gap-2 p-4 border-b border-accent/20">
        <FiMessageSquare className="text-primary" size={24} />
        <h1 className="text-lg font-bold">ChatApp</h1>
      </div>

      {/* Search */}
      <div className="p-3">
        <div className="flex items-center gap-2 bg-background border border-accent/30 rounded-lg px-3 py-2">
          <FiSearch className="text-accent" />
          <input
            type="text"
            placeholder="Search users..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-transparent outline-none w-full text-sm"
          />
        </div>
      </div>

      {/* User list */}
      <div className="flex-1 overflow-y-auto">
        {users.map((u) => {
          const isOnline = onlineUsers.includes(u._id);
          const isSelected = selectedUser?._id === u._id;

          return (
            <button
              key={u._id}
              onClick={() => onSelectUser(u)}
              className={`w-full flex items-center gap-3 p-3 text-left hover:bg-accent/10 transition ${
                isSelected ? "bg-accent/20" : ""
              }`}
            >
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-semibold">
                  {u.username.charAt(0).toUpperCase()}
                </div>
                {/* Small green dot shows online status */}
                {isOnline && (
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-card rounded-full" />
                )}
              </div>
              <div>
                <p className="font-medium">{u.username}</p>
                <p className="text-xs text-text/60">{isOnline ? "Online" : "Offline"}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Sidebar;
