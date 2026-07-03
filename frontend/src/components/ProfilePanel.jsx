import { useState, useContext, useEffect } from "react";
import { FiSun, FiMoon, FiLogOut, FiEdit2 } from "react-icons/fi";
import { AuthContext } from "../context/AuthContext";
import api from "../services/api";

const ProfilePanel = () => {
  const { user, setUser, logout } = useContext(AuthContext);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    username: user.username,
    email: user.email,
    about: user.about,
  });

  // ── THEME TOGGLE ─────────────────────────────────────────────
  // We keep theme as simple local state here since only this one
  // component needs to control it - no Context needed for this.
  // isDark is initialized from localStorage so the choice survives refresh.
  const [isDark, setIsDark] = useState(() => localStorage.getItem("theme") === "dark");

  // Whenever isDark changes, add/remove the "dark" class on <html>.
  // Tailwind's darkMode: "class" setting is what makes this work -
  // every dark: utility class in our components activates based on this.
  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const { data } = await api.put("/users/profile", formData);
    // Merge updated fields into existing user (keep the token intact)
    setUser({ ...user, ...data });
    setIsEditing(false);
  };

  return (
    <div className="h-full flex flex-col bg-card text-text border-l border-accent/20 p-5">
      {/* Avatar + basic info */}
      <div className="flex flex-col items-center text-center mb-6">
        <div className="w-20 h-20 rounded-full bg-primary text-white flex items-center justify-center text-2xl font-semibold mb-3">
          {user.username.charAt(0).toUpperCase()}
        </div>

        {!isEditing ? (
          <>
            <h2 className="font-semibold text-lg">{user.username}</h2>
            <p className="text-sm text-text/60">{user.email}</p>
            <p className="text-sm mt-2">{user.about}</p>
          </>
        ) : (
          <form onSubmit={handleSave} className="w-full text-left">
            <label className="text-xs">Username</label>
            <input
              name="username"
              value={formData.username}
              onChange={handleChange}
              className="w-full mb-2 p-2 text-sm rounded border border-accent/30 bg-background"
            />
            <label className="text-xs">Email</label>
            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full mb-2 p-2 text-sm rounded border border-accent/30 bg-background"
            />
            <label className="text-xs">About</label>
            <textarea
              name="about"
              value={formData.about}
              onChange={handleChange}
              className="w-full mb-3 p-2 text-sm rounded border border-accent/30 bg-background"
            />
            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 bg-primary text-white py-1.5 rounded text-sm"
              >
                Save
              </button>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="flex-1 border border-accent/30 py-1.5 rounded text-sm"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-1 text-xs text-primary mt-3"
          >
            <FiEdit2 size={12} /> Edit Profile
          </button>
        )}
      </div>

      <div className="mt-auto flex flex-col gap-2">
        {/* Theme toggle */}
        <button
          onClick={() => setIsDark(!isDark)}
          className="flex items-center justify-center gap-2 py-2 rounded border border-accent/30 text-sm hover:bg-accent/10"
        >
          {isDark ? <FiSun /> : <FiMoon />}
          {isDark ? "Light Mode" : "Dark Mode"}
        </button>

        {/* Logout */}
        <button
          onClick={logout}
          className="flex items-center justify-center gap-2 py-2 rounded bg-red-500 text-white text-sm hover:opacity-90"
        >
          <FiLogOut /> Logout
        </button>
      </div>
    </div>
  );
};

export default ProfilePanel;
