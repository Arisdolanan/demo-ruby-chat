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
        {/* Sidebar */}
        <ChatSidebar 
          chatrooms={chatrooms}
          currentChatroom={currentChatroom}
          onChatroomSelect={handleChatroomSelect}
          userName={userName}
          onUserNameClick={() => setShowNameForm(true)}
          className="w-64 md:w-1/4"
        />
        
        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col">
          <div className="bg-white p-4 border-b border-gray-300 flex justify-between items-center">
            <Heading level={2} className="text-lg">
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