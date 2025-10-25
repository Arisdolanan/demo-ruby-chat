import { Head } from '@inertiajs/react'
import { useState, useEffect } from 'react'
import ChatSidebar from '../components/organisms/ChatSidebar'
import ChatMessages from '../components/organisms/ChatMessages'
import MessageInput from '../components/molecules/MessageInput'
import Heading from '../components/atoms/Heading'
import { createConsumer } from '@rails/actioncable'

export default function Chat({ chatrooms, messages, current_user }) {
  const [currentChatroom, setCurrentChatroom] = useState(chatrooms[0] || null)
  const [chatMessages, setChatMessages] = useState(messages)
  const [cable, setCable] = useState(null)
  const [subscription, setSubscription] = useState(null)
  const [userName, setUserName] = useState(current_user)
  const [showNameForm, setShowNameForm] = useState(false)
  const [newUserName, setNewUserName] = useState(current_user)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  
  // Create ActionCable consumer
  useEffect(() => {
    const wsUrl = process.env.NODE_ENV === 'production' 
      ? `wss://${window.location.host}/cable` 
      : `ws://${window.location.host}/cable`
      
    const consumer = createConsumer(wsUrl)
    setCable(consumer)
    
    return () => {
      consumer.disconnect()
    }
  }, [])
  
  // Subscribe to chatroom channel
  useEffect(() => {
    if (!cable || !currentChatroom) return
    
    if (subscription) {
      subscription.unsubscribe()
    }
    
    const newSubscription = cable.subscriptions.create(
      { channel: 'ChatChannel', room_id: currentChatroom.id },
      {
        received: (data) => {
          setChatMessages(prevMessages => [...prevMessages, data])
        }
      }
    )
    
    setSubscription(newSubscription)
    
    fetch(`/chat/messages?room_id=${currentChatroom.id}`)
      .then(response => response.json())
      .then(data => setChatMessages(data))
      .catch(error => console.error('Error fetching messages:', error))
    
    return () => {
      if (newSubscription) {
        newSubscription.unsubscribe()
      }
    }
  }, [cable, currentChatroom])
  
  const handleSendMessage = (messageContent) => {
    if (messageContent.trim() === '' || !subscription) return
    
    subscription.send({
      content: messageContent,
      user: userName
    })
  }
  
  const handleChatroomSelect = (chatroom) => {
    setCurrentChatroom(chatroom)
    if (window.innerWidth < 768) {
      setSidebarOpen(false)
    }
  }
  
  const handleSetName = (e) => {
    e.preventDefault()
    if (newUserName.trim() === '') return
    
    const formData = new FormData()
    formData.append('user_name', newUserName)
    
    fetch('/chat/set_user_name', {
      method: 'POST',
      body: formData,
      headers: {
        'X-CSRF-Token': document.querySelector('[name="csrf-token"]')?.content
      }
    }).then(() => {
      setUserName(newUserName)
      setShowNameForm(false)
    })
  }

  return (
    <>
      <Head title="Chat Application" />
      
      {showNameForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <h2 className="text-xl font-bold mb-4">Set Your Name</h2>
            <form onSubmit={handleSetName}>
              <input
                type="text"
                value={newUserName}
                onChange={(e) => setNewUserName(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md mb-4"
                placeholder="Enter your name"
                autoFocus
              />
              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowNameForm(false)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      
      <div className="flex h-screen bg-gray-100">
        {/* Mobile sidebar overlay */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 z-40 bg-black bg-opacity-50 md:hidden"
            onClick={() => setSidebarOpen(false)}
          ></div>
        )}        
        <div 
          className={`fixed md:relative z-50 transform transition-transform duration-300 ease-in-out md:transform-none md:z-auto
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
            md:translate-x-0 w-64 h-full md:h-auto`}
        >
          <ChatSidebar 
            chatrooms={chatrooms}
            currentChatroom={currentChatroom}
            onChatroomSelect={handleChatroomSelect}
            userName={userName}
            onUserNameClick={() => setShowNameForm(true)}
            className="h-full md:h-full"
          />
        </div>
        
        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col w-full">
          <div className="bg-white p-4 border-b border-gray-300 flex justify-between items-center">
            {/* Mobile menu button */}
            <button
              type="button"
              className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-100 focus:outline-none"
              onClick={() => setSidebarOpen(true)}
            >
              <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            
            <div className="md:hidden text-lg font-semibold truncate mx-2">
              {currentChatroom ? currentChatroom.name : 'Chat App'}
            </div>
            
            <Heading level={2} className="text-lg hidden md:block">
              {currentChatroom ? currentChatroom.name : 'Select a chatroom'}
            </Heading>            
            <div className="text-sm text-gray-600">
              Logged in as: <span className="font-semibold">{userName}</span>
              <button 
                onClick={() => setShowNameForm(true)}
                className="ml-2 text-blue-500 hover:text-blue-700"
              >
                (Change)
              </button>
            </div>
          </div>
          
          {currentChatroom ? (
            <>
              <ChatMessages 
                messages={chatMessages}
                currentUser={userName}
                className="flex-1"
              />
              
              <div className="bg-white p-4 border-t border-gray-300">
                <MessageInput onSend={handleSendMessage} />
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center bg-gray-50">
              <div className="text-gray-500 text-center">
                <p>Select a chatroom to start chatting</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}