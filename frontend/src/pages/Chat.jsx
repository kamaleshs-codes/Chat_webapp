import { useState } from "react";
import Sidebar from "../components/Sidebar";
import ChatWindow from "../components/ChatWindow";
import ProfilePanel from "../components/ProfilePanel";

const Chat = () => {
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <div className='flex w-full h-screen bg-background'>
      <div className='w-[30%] hidden md:block'>
        <Sidebar selectedUser={selectedUser} onSelectUser={setSelectedUser} />
      </div>
      <div className='flex-1 md:w-[45%]'>
        <ChatWindow selectedUser={selectedUser} />
      </div>
      <div className='w-[25%] hidden lg:block'>
        <ProfilePanel />
      </div>
    </div>
  );
};

export default Chat;
