'use client';

import { useState } from 'react';

const conversations = [
  { id: 1, name: 'Michael Torres', avatar: 'MT', lastMessage: 'The electrical inspection is scheduled for tomorrow at 2pm', time: '2 min ago', unread: 2, online: true },
  { id: 2, name: 'Sarah Chen', avatar: 'SC', lastMessage: 'I\'ve uploaded the new cabinet designs to the shared folder', time: '15 min ago', unread: 0, online: true },
  { id: 3, name: 'Emily Davis', avatar: 'ED', lastMessage: 'All wiring has been completed in the kitchen area', time: '1 hour ago', unread: 0, online: false },
  { id: 4, name: 'Marcus Johnson', avatar: 'MJ', lastMessage: 'Need to discuss the flooring timeline', time: '2 hours ago', unread: 1, online: true },
  { id: 5, name: 'Alex Kim', avatar: 'AK', lastMessage: 'Plumbing fixtures have arrived', time: 'Yesterday', unread: 0, online: false },
  { id: 6, name: 'Lisa Wang', avatar: 'LW', lastMessage: 'Here are the color palette options for the living room', time: 'Yesterday', unread: 0, online: true },
];

const messages = [
  { id: 1, sender: 'Michael Torres', avatar: 'MT', content: 'Hi John! Just wanted to give you an update on the kitchen renovation project.', time: '10:30 AM', isOwn: false },
  { id: 2, sender: 'You', avatar: 'JD', content: 'Great, thanks Michael! How is everything progressing?', time: '10:32 AM', isOwn: true },
  { id: 3, sender: 'Michael Torres', avatar: 'MT', content: 'The electrical work is going smoothly. We\'ve completed about 80% of the rewiring. The new outlets in the kitchen island are all installed.', time: '10:35 AM', isOwn: false },
  { id: 4, sender: 'Michael Torres', avatar: 'MT', content: 'The electrical inspection is scheduled for tomorrow at 2pm. I\'ll send you a reminder in the morning.', time: '10:36 AM', isOwn: false },
  { id: 5, sender: 'You', avatar: 'JD', content: 'Perfect! Should I be present for the inspection?', time: '10:38 AM', isOwn: true },
  { id: 6, sender: 'Michael Torres', avatar: 'MT', content: 'It\'s not required, but you\'re welcome to join if you\'d like to see the progress firsthand. I\'ll be there to handle everything with the inspector.', time: '10:40 AM', isOwn: false },
];

export default function MessagesPage() {
  const [selectedConversation, setSelectedConversation] = useState(conversations[0]);
  const [newMessage, setNewMessage] = useState('');
  const [showConversations, setShowConversations] = useState(false);

  const handleConversationSelect = (conv) => {
    setSelectedConversation(conv);
    setShowConversations(false); // Hide conversations on mobile after selection
  };

  return (
    <div className="animate-fade-in fixed inset-0 top-[73px] lg:left-72 z-20">
      <div className="glass-card h-full flex overflow-hidden relative">
        {/* Conversations List */}
        <div className={`
          absolute lg:relative inset-0 lg:inset-auto z-40 lg:z-auto
          w-full lg:w-80 border-r border-gray-200 dark:border-midnight-700 flex flex-col bg-white dark:bg-midnight-900
          ${showConversations ? 'block' : 'hidden lg:flex'}
        `}>
          <div className="p-3 sm:p-4 border-b border-gray-200 dark:border-midnight-700">
            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <h2 className="font-display font-semibold text-lg sm:text-xl text-gray-900 dark:text-white">Messages</h2>
              <button
                onClick={() => setShowConversations(false)}
                className="lg:hidden p-2 text-gray-600 dark:text-midnight-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-midnight-800 rounded-lg transition-colors"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="relative">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-midnight-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search messages..."
                className="form-input text-sm sm:text-base pl-9 sm:pl-10"
              />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            {conversations.map((conv) => (
              <button
                key={conv.id}
                onClick={() => handleConversationSelect(conv)}
                className={`w-full p-3 sm:p-4 flex items-start gap-2 sm:gap-3 hover:bg-gray-50 dark:hover:bg-midnight-800/50 transition-colors text-left ${
                  selectedConversation.id === conv.id ? 'bg-gray-50 dark:bg-midnight-800/50 border-l-2 border-ember-500' : ''
                }`}
              >
                <div className="relative flex-shrink-0">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-midnight-500 to-midnight-600 flex items-center justify-center text-white text-sm sm:text-base font-medium">
                    {conv.avatar}
                  </div>
                  {conv.online && (
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 sm:w-3 sm:h-3 bg-emerald-500 rounded-full border-2 border-midnight-900" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-medium text-gray-900 dark:text-white truncate text-sm sm:text-base">{conv.name}</h3>
                    <span className="text-gray-600 dark:text-midnight-400 text-xs flex-shrink-0">{conv.time}</span>
                  </div>
                  <p className="text-gray-600 dark:text-midnight-400 text-xs sm:text-sm truncate mt-0.5 sm:mt-1">{conv.lastMessage}</p>
                </div>
                {conv.unread > 0 && (
                  <span className="w-5 h-5 bg-ember-500 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {conv.unread}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className={`flex-1 flex flex-col ${showConversations ? 'hidden lg:flex' : 'flex'}`}>
          {/* Chat Header */}
          <div className="p-3 sm:p-4 border-b border-gray-200 dark:border-midnight-700 flex items-center justify-between">
            <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
              <button
                onClick={() => setShowConversations(true)}
                className="lg:hidden p-2 text-gray-600 dark:text-midnight-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-midnight-800 rounded-lg transition-colors flex-shrink-0"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <div className="relative flex-shrink-0">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-midnight-500 to-midnight-600 flex items-center justify-center text-white text-sm sm:text-base font-medium">
                  {selectedConversation.avatar}
                </div>
                {selectedConversation.online && (
                  <span className="absolute bottom-0 right-0 w-2 h-2 sm:w-2.5 sm:h-2.5 bg-emerald-500 rounded-full border-2 border-midnight-900" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-medium text-gray-900 dark:text-white truncate text-sm sm:text-base">{selectedConversation.name}</h3>
                <p className="text-gray-600 dark:text-midnight-400 text-xs sm:text-sm">
                  {selectedConversation.online ? 'Online' : 'Offline'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
              <button className="p-2 text-gray-600 dark:text-midnight-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-midnight-700 rounded-lg transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </button>
              <button className="p-2 text-midnight-400 hover:text-white hover:bg-midnight-700 rounded-lg transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </button>
              <button className="p-2 text-midnight-400 hover:text-white hover:bg-midnight-700 rounded-lg transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-4">
            {messages.map((msg) => (
              <div 
                key={msg.id}
                className={`flex items-end gap-2 ${msg.isOwn ? 'flex-row-reverse' : ''}`}
              >
                {!msg.isOwn && (
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-midnight-500 to-midnight-600 flex items-center justify-center text-white text-xs sm:text-sm font-medium flex-shrink-0">
                    {msg.avatar}
                  </div>
                )}
                <div className={`max-w-[75%] sm:max-w-[70%] ${msg.isOwn ? 'items-end' : 'items-start'}`}>
                  <div className={`
                    px-3 py-2 sm:px-4 sm:py-3 rounded-2xl text-sm sm:text-base
                    ${msg.isOwn 
                      ? 'bg-ember-500 text-white rounded-br-sm' 
                      : 'bg-gray-200 dark:bg-midnight-700 text-gray-900 dark:text-white rounded-bl-sm'
                    }
                  `}>
                    <p className="break-words">{msg.content}</p>
                  </div>
                  <span className="text-gray-500 dark:text-midnight-500 text-xs mt-0.5 sm:mt-1 block">{msg.time}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Message Input */}
          <div className="p-3 sm:p-4 border-t border-gray-200 dark:border-midnight-700">
            <div className="flex items-center gap-2 sm:gap-3">
              <button className="p-1.5 sm:p-2 text-gray-600 dark:text-midnight-400 hover:text-gray-900 dark:hover:text-white transition-colors flex-shrink-0">
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                </svg>
              </button>
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type a message..."
                className="form-input text-sm sm:text-base flex-1"
              />
              <button className="p-1.5 sm:p-2 text-gray-600 dark:text-midnight-400 hover:text-gray-900 dark:hover:text-white transition-colors flex-shrink-0 hidden sm:block">
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </button>
              <button className="btn-primary p-2 sm:p-3 flex-shrink-0">
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

