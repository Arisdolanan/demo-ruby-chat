import React from 'react';

const ChatMessage = ({ message, currentUser }) => {
  const isCurrentUser = message.user === currentUser;
  const displayName = isCurrentUser ? 'You' : message.user;
  
  return (
    <div className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'}`}>
      <div 
        className={`max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg px-4 py-2 rounded-lg ${
          isCurrentUser 
            ? 'bg-blue-500 text-white rounded-br-none' 
            : 'bg-white text-gray-800 rounded-bl-none border border-gray-200'
        }`}
      >
        <div className="font-semibold text-sm">{displayName}</div>
        <div>{message.content}</div>
        <div className={`text-xs mt-1 ${isCurrentUser ? 'text-blue-100' : 'text-gray-500'}`}>
          {message.timestamp}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;