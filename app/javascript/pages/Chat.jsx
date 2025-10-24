import { Head } from '@inertiajs/react'
import { useState } from 'react'

export default function Chat({ chatrooms, messages, current_user }) {
  const [currentChatroom, setCurrentChatroom] = useState(chatrooms[0])
  const [messageInput, setMessageInput] = useState('')
  const [chatMessages, setChatMessages] = useState(messages)
  const [newRoomName, setNewRoomName] = useState('')
  const [showCreateRoomForm, setShowCreateRoomForm] = useState(false)

  const handleSendMessage = (e) => {
    e.preventDefault()
    if (messageInput.trim() === '') return
    
    const newMessage = {
      id: chatMessages.length + 1,
      user: current_user,
      content: messageInput,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
    
    setChatMessages([...chatMessages, newMessage])
    setMessageInput('')
  }
  
  const handleCreateRoom = (e) => {
    e.preventDefault()
    if (newRoomName.trim() === '') return    
    alert(`Chatroom "${newRoomName}" would be created in a real application!`)
    setNewRoomName('')
    setShowCreateRoomForm(false)
  }

  return (
    <>
      <Head title="Chat Application" />
      
      <div className="flex h-screen bg-gray-100">
        {/* Sidebar */}
        <div className="w-64 md:w-1/4 bg-white border-r border-gray-300 flex flex-col">
          <div className="p-4 border-b border-gray-300 flex justify-between items-center">
            <h1 className="text-xl font-bold">Chat App</h1>
            <button 
              onClick={() => setShowCreateRoomForm(!showCreateRoomForm)}
              className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              +
            </button>
          </div>
          
          {/* Create Room Form */}
          {showCreateRoomForm && (
            <div className="p-4 border-b border-gray-200">
              <form onSubmit={handleCreateRoom} className="mb-2">
                <input
                  type="text"
                  value={newRoomName}
                  onChange={(e) => setNewRoomName(e.target.value)}
                  placeholder="Room name"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  autoFocus
                />
                <div className="flex space-x-2">
                  <button
                    type="submit"
                    className="flex-1 bg-blue-500 text-white rounded-lg px-3 py-1 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 text-sm"
                  >
                    Create
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCreateRoomForm(false)}
                    className="flex-1 bg-gray-300 text-gray-700 rounded-lg px-3 py-1 hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 text-sm"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}
          
          <div className="flex-1 overflow-y-auto">
            <div className="p-2 text-sm font-semibold text-gray-500 uppercase">Chatrooms</div>
            {chatrooms.map((chatroom) => (
              <div 
                key={chatroom.id}
                className={`p-4 border-b border-gray-200 cursor-pointer hover:bg-gray-50 ${
                  currentChatroom.id === chatroom.id ? 'bg-blue-50 border-l-4 border-l-blue-500' : ''
                }`}
                onClick={() => setCurrentChatroom(chatroom)}
              >
                <div className="font-medium">{chatroom.name}</div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col">
          <div className="bg-white p-4 border-b border-gray-300">
            <h2 className="text-lg font-semibold">{currentChatroom.name}</h2>
          </div>
          <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
            <div className="space-y-4">
              {chatMessages.map((message) => (
                <div 
                  key={message.id} 
                  className={`flex ${message.user === current_user ? 'justify-end' : 'justify-start'}`}
                >
                  <div 
                    className={`max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg px-4 py-2 rounded-lg ${
                      message.user === current_user 
                        ? 'bg-blue-500 text-white rounded-br-none' 
                        : 'bg-white text-gray-800 rounded-bl-none border border-gray-200'
                    }`}
                  >
                    <div className="font-semibold text-sm">{message.user}</div>
                    <div>{message.content}</div>
                    <div className={`text-xs mt-1 ${message.user === current_user ? 'text-blue-100' : 'text-gray-500'}`}>
                      {message.timestamp}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>         
          <div className="bg-white p-4 border-t border-gray-300">
            <form onSubmit={handleSendMessage} className="flex">
              <input
                type="text"
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 border border-gray-300 rounded-l-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                type="submit"
                className="bg-blue-500 text-white px-6 py-2 rounded-r-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Send
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}