import React from 'react'
import { useChatStore } from '../store/useChatStore'

const ActiveTabSwitch = () => {
  const { activeTab, setActiveTab } = useChatStore()

  return (
    <div className="w-full flex justify-center items-center py-2 border-t border-zinc-800">
      <div className="w-[90%] flex bg-zinc-800/70 rounded-xl overflow-hidden backdrop-blur-sm shadow-inner">
        
        <button
          className={`w-1/2 py-2 text-sm font-medium transition-all duration-200 ${
            activeTab === 'chats'
              ? 'bg-cyan-500/20 text-cyan-300 shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-zinc-700/40'
          }`}
          onClick={() => setActiveTab('chats')}
        >
          Chats
        </button>

        <button
          className={`w-1/2 py-2 text-sm font-medium transition-all duration-200 ${
            activeTab === 'contacts'
              ? 'bg-cyan-500/20 text-cyan-300 shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-zinc-700/40'
          }`}
          onClick={() => setActiveTab('contacts')}
        >
          Contacts
        </button>

      </div>
    </div>
  )
}

export default ActiveTabSwitch
