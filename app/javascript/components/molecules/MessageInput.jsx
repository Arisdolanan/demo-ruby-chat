import React, { useState } from 'react';
import Button from '../atoms/Button';
import Input from '../atoms/Input';

const MessageInput = ({ onSend }) => {
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() === '') return;
    
    onSend(message);
    setMessage('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex">
      <div className="flex-1">
        <Input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message..."
          className="w-full rounded-r-none"
        />
      </div>
      <Button type="submit" variant="primary" className="rounded-l-none">
        Send
      </Button>
    </form>
  );
};

export default MessageInput;