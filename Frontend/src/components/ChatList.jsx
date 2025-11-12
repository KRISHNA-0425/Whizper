import React, { useEffect } from 'react';
import { useChatStore } from '../store/useChatStore';
import UserLoading from './userLoading';
import NoChatsFound from './NoChatsFound';
import dp from '../assets/dp.png';
import { useAuthStore } from '../store/useAuthStore';

const ChatList = () => {
  const { getMyChatPartners, chats, isUserLoading, setSelectedUser } = useChatStore();
  const { onlineUsers } = useAuthStore();

  useEffect(() => {
    getMyChatPartners();
  }, [getMyChatPartners]);

  if (isUserLoading) return <UserLoading />;
  if (chats.length === 0) return <NoChatsFound />;

  return (
    <>
      {chats.map((chat) => {
        const isOnline = onlineUsers?.includes(chat._id?.toString());

        return (
          <div
            key={chat._id}
            onClick={() => setSelectedUser(chat)}
            className="flex items-center gap-4 p-4 rounded-lg cursor-pointer 
                       hover:bg-cyan-500/20 transition-colors bg-cyan-500/10"
          >
            {/* Avatar with status indicator */}
            <div className="indicator">
              <span
                className={`indicator-item indicator-bottom badge ${
                  isOnline ? 'badge-success' : 'badge-neutral'
                } w-3 h-3 p-0 rounded-full`}
              ></span>

              <div className="avatar">
                <div className="w-12 rounded-full ring ring-slate-800 ring-offset-base-100 ring-offset-2">
                  <img src={chat.profilePic || dp} alt={chat.fullName} />
                </div>
              </div>
            </div>

            {/* Name */}
            <div>
              <h3 className="text-slate-200 text-lg font-medium capitalize">
                {chat.fullName}
              </h3>
              <p className="text-sm text-slate-500">
                {isOnline ? 'Online' : 'Offline'}
              </p>
            </div>
          </div>
        );
      })}
    </>
  );
};

export default ChatList;
