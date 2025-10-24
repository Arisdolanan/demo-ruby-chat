import React, { useState } from 'react';
import Heading from '../atoms/Heading';
import Button from '../atoms/Button';
import Input from '../atoms/Input';
import ChatRoomItem from '../molecules/ChatRoomItem';

const ChatSidebar = ({ chatrooms, currentChatroom, onChatroomSelect, className = '' }) => {
  const [showCreateRoomForm, setShowCreateRoomForm] = useState(false);
  const [newRoomName, setNewRoomName] = useState('');

  const handleCreateRoom = (e) => {
    e.preventDefault();
    if (newRoomName.trim() === '') return;    
    alert(`Chatroom "${newRoomName}" would be created in a real application!`);
    setNewRoomName('');
    setShowCreateRoomForm(false);
  };

  return (
    <div className={`bg-white border-r border-gray-300 flex flex-col ${className}`}>
      <div className="p-4 border-b border-gray-300 flex justify-between items-center">
        <Heading level={1} className="text-xl">Chat App</Heading>
        <Button 
          onClick={() => setShowCreateRoomForm(!showCreateRoomForm)}
          variant="primary"
          className="w-8 h-8 rounded-full flex items-center justify-center"
        >
          +
        </Button>
      </div>
      
      {/* Create Room Form */}
      {showCreateRoomForm && (
        <div className="p-4 border-b border-gray-200">
          <form onSubmit={handleCreateRoom} className="mb-2">
            <Input
              type="text"
              value={newRoomName}
              onChange={(e) => setNewRoomName(e.target.value)}
              placeholder="Room name"
              className="w-full mb-2"
              autoFocus
            />
            <div className="flex space-x-2">
              <Button type="submit" variant="primary" size="sm" className="flex-1">
                Create
              </Button>
              <Button 
                type="button" 
                variant="secondary" 
                size="sm" 
                className="flex-1"
                onClick={() => setShowCreateRoomForm(false)}
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      )}
      
      <div className="flex-1 overflow-y-auto">
        <div className="p-2 text-sm font-semibold text-gray-500 uppercase">Chatrooms</div>
        {chatrooms.map((chatroom) => (
          <ChatRoomItem
            key={chatroom.id}
            chatroom={chatroom}
            isActive={currentChatroom.id === chatroom.id}
            onClick={() => onChatroomSelect(chatroom)}
          />
        ))}
      </div>
    </div>
  );
};

export default ChatSidebar;