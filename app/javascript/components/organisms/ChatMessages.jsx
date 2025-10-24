import React from 'react';
import ChatMessage from '../molecules/ChatMessage';

const ChatMessages = ({ messages, currentUser, className = '' }) => {
  return (
    <div className={`overflow-y-auto p-4 bg-gray-50 ${className}`}>
      <div className="space-y-4">
        {messages.map((message) => (
          <ChatMessage 
            key={message.id} 
            message={message} 
            currentUser={currentUser} 
          />
        ))}
      </div>
    </div>
  );
};

export default ChatMessages;