import { useState } from "react";
import Sidebar from "../components/Sidebar";
import ChatWindow from "../components/ChatWindow";
import ProfilePanel from "../components/ProfilePanel";

// This page owns "which conversation is currently open" (selectedUser)
// and passes it down to both Sidebar (to highlight it) and ChatWindow
// (to load/display it). This is the simplest way to share that piece
// of state between siblings - lifting state up, no Context needed here.
const Chat = () => {
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <div className='flex w-full h-screen bg-background'>
      {/* Left: 30% */}
      <div className='w-[30%] hidden md:block'>
        <Sidebar selectedUser={selectedUser} onSelectUser={setSelectedUser} />
      </div>

      {/* Middle: 45% (grows to fill remaining space on smaller screens) */}
      <div className='flex-1 md:w-[45%]'>
        <ChatWindow selectedUser={selectedUser} />
      </div>

      {/* Right: 25% */}
      <div className='w-[25%] hidden lg:block'>
        <ProfilePanel />
      </div>
    </div>
  );
};

export default Chat;
