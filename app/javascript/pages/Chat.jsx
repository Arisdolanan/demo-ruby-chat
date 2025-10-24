import { Head } from '@inertiajs/react'
import { useState } from 'react'
import ChatSidebar from '../components/organisms/ChatSidebar'
import ChatMessages from '../components/organisms/ChatMessages'
import MessageInput from '../components/molecules/MessageInput'
import Heading from '../components/atoms/Heading'

export default function Chat({ chatrooms, messages, current_user }) {
  const [currentChatroom, setCurrentChatroom] = useState(chatrooms[0])
  const [chatMessages, setChatMessages] = useState(messages)

  const handleSendMessage = (messageContent) => {
    const newMessage = {
      id: chatMessages.length + 1,
      user: current_user,
      content: messageContent,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
    
    setChatMessages([...chatMessages, newMessage])
  }

  return (
    <>
      <Head title="Chat Application" />
      
      <div className="flex h-screen bg-gray-100">
        {/* Sidebar */}
        <ChatSidebar 
          chatrooms={chatrooms}
          currentChatroom={currentChatroom}
          onChatroomSelect={setCurrentChatroom}
          className="w-64 md:w-1/4"
        />
        
        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col">
          <div className="bg-white p-4 border-b border-gray-300">
            <Heading level={2} className="text-lg">
              {currentChatroom.name}
            </Heading>
          </div>
          
          <ChatMessages 
            messages={chatMessages}
            currentUser={current_user}
            className="flex-1"
          />
          
          <div className="bg-white p-4 border-t border-gray-300">
            <MessageInput onSend={handleSendMessage} />
          </div>
        </div>
      </div>
    </>
  )
}
