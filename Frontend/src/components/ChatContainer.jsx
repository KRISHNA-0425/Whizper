import React, { useEffect, useRef } from "react";
import { useChatStore } from "../store/useChatStore";
import { useAuthStore } from "../store/useAuthStore";
import ChatHeader from "./ChatHeader";
import NoChatHistory from "./NoChatHistory";
import MessageInput from "./MessageInput";
import MessageLoading from "./MessageLoading";
import dp from "../assets/dp.png";

const ChatContainer = () => {
  const { selectedUser, getMessagesByUserId, messages, isMessageLoading, subscribeToMessages, unSubscribeToMessages } = useChatStore();
  const { authUser } = useAuthStore();
  const scrollRef = useRef(null);

  // Fetch messages when selectedUser changes
  useEffect(() => {
    if (selectedUser?._id) getMessagesByUserId(selectedUser._id);
    subscribeToMessages()

    return () => unSubscribeToMessages()
  }, [selectedUser, getMessagesByUserId, subscribeToMessages, unSubscribeToMessages]);

  // Scroll to bottom when messages change
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);


  if (!selectedUser) return null;

  return (
    <div className="flex flex-col h-full w-full bg-[#151518] text-white">
      {/* Header */}
      <ChatHeader />

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 px-4 py-6 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-slate-900"
      >
        {isMessageLoading ? (
          <MessageLoading />
        ) : !Array.isArray(messages) || messages.length === 0 ? (
          <NoChatHistory />
        ) : (
          <div className="max-w-3xl mx-auto space-y-4">
            {messages.map((msg) => {
              const isSentByUser = msg.senderId === authUser?._id;
              const userAvatar = isSentByUser
                ? authUser.profilePic || dp
                : selectedUser.profilePic || dp;

              console.log(messages)
              return (
                <div key={msg._id} className={`chat ${isSentByUser ? "chat-end" : "chat-start"}`}>
                  {/* Avatar */}
                  <div className="chat-image avatar">
                    <div className="w-10 rounded-full">
                      <img src={userAvatar} alt="User Avatar" />
                    </div>
                  </div>

                  {/* Bubble */}
                  <div
                    className={`chat-bubble relative flex flex-col gap-1 px-3 py-2 max-w-[70%] break-words ${isSentByUser ? "bg-cyan-600 text-white" : "bg-slate-800 text-slate-200"
                      }`}
                  >
                    {msg.image && (
                      <img
                        src={msg.image}
                        alt="Sent media"
                        className="max-h-48 max-w-48 rounded-lg object-cover border border-slate-700"
                      />
                    )}

                    {msg.text && (
                      <p className="leading-snug tracking-wide text-[15px] break-words">{msg.text}</p>
                    )}

                    {/* Time inside bubble */}
                    <span
                      className={`text-[10px] mt-1 opacity-70 ${isSentByUser ? "self-end text-white/70" : "self-start text-slate-400"
                        }`}
                    >
                      {new Date(msg.createdAt || Date.now()).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Input */}
      <MessageInput />
    </div>
  );
};

export default ChatContainer;
