import React from 'react';

const ChatRoomItem = ({ chatroom, isActive, onClick }) => {
  return (
    <div 
      className={`p-4 border-b border-gray-200 cursor-pointer hover:bg-gray-50 ${
        isActive ? 'bg-blue-50 border-l-4 border-l-blue-500' : ''
      }`}
      onClick={onClick}
    >
      <div className="font-medium">{chatroom.name}</div>
    </div>
  );
};

export default ChatRoomItem;