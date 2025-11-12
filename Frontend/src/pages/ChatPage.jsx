import React from 'react'
// import { useAuthStore } from '../store/useAuthStore'
import { useChatStore } from '../store/useChatStore'
import ProfileHeader from '../components/ProfileHeader'
import ActiveTabSwitch from '../components/ActiveTabSwitch'
import ChatList from '../components/ChatList'
import ContactList from '../components/ContactList'
import ChatContainer from '../components/ChatContainer'
import Welcome from '../components/Welcome'

const ChatPage = () => {
  // const { logout } = useAuthStore()
  const { activeTab, selectedUser } = useChatStore()

  return (
    <div className="flex h-screen w-full bg-zinc-950 text-zinc-100 overflow-hidden">

      {/* Left Sidebar (30%) */}
      <div className="w-[30%]  bg-zinc-900 border-r border-zinc-800 flex flex-col shadow-lg">
        
        {/* Profile & Tabs */}
        <div className="border-b border-zinc-800 backdrop-blur-sm bg-zinc-900/80 sticky top-0 z-10">
          <ProfileHeader />
          <ActiveTabSwitch />
        </div>

        {/* Chat / Contact List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 
                        scrollbar-thin scrollbar-thumb-zinc-700 scrollbar-track-zinc-900">
          {activeTab === "chats" ? <ChatList /> : <ContactList />}
        </div>
      </div>

      {/* Right Chat Section (70%) */}
      <div className="w-[70%] flex flex-col bg-gradient-to-br from-zinc-900 to-zinc-950 relative">
        {selectedUser ? (
          <ChatContainer />
        ) : (
          <div className="flex-1 flex items-center justify-center text-zinc-400">
            <Welcome />
          </div>
        )}
      </div>

    </div>
  )
}

export default ChatPage
