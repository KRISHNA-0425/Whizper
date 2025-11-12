import React, { useEffect } from 'react';
import { useChatStore } from '../store/useChatStore';
import { useAuthStore } from '../store/useAuthStore';
import dp from '../assets/dp.png';
import { XIcon } from 'lucide-react';

const ChatHeader = () => {
  const { selectedUser, setSelectedUser } = useChatStore();
  const { onlineUsers } = useAuthStore();

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") setSelectedUser(null);
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [setSelectedUser]);

  if (!selectedUser) return null;

  const isOnline = onlineUsers?.includes(selectedUser._id?.toString());

  return (
    <div className='flex justify-between items-center bg-slate-800/50 border-b border-slate-700/50 max-h-[84px] px-6 flex-1'>
      <div className='flex items-center space-x-3'>
        {/* Avatar with indicator */}
        <div className='indicator'>
          <span className={`indicator-item indicator-bottom badge badge-xs rounded-full ${isOnline ? 'badge-success' : 'badge-neutral'}`}></span>
          <div className='w-12 h-12 rounded-full overflow-hidden ring ring-slate-700 ring-offset-base-100 ring-offset-2'>
            <img src={selectedUser.profilePic || dp} alt={selectedUser.fullName} className='object-cover w-full h-full' />
          </div>
        </div>

        {/* User Info */}
        <div>
          <h3 className='text-slate-200 font-semibold uppercase text-xl'>{selectedUser.fullName}</h3>
          <p className='text-sm text-slate-400'>{isOnline ? 'Online' : 'Offline'}</p>
        </div>
      </div>

      {/* Close Button */}
      <button onClick={() => setSelectedUser(null)}>
        <XIcon className='w-5 h-5 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer' />
      </button>
    </div>
  );
};

export default ChatHeader;
