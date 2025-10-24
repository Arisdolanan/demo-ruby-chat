class ChatController < ApplicationController
  def index
    @chatrooms = [
      { id: 1, name: "General" },
      { id: 2, name: "Random" },
      { id: 3, name: "Tech Talk" }
    ]
    
    @messages = [
      { id: 1, user: "Alice", content: "Hello everyone!", timestamp: "10:30 AM" },
      { id: 2, user: "Bob", content: "Hi Alice! How are you?", timestamp: "10:32 AM" },
      { id: 3, user: "Charlie", content: "Great to be here!", timestamp: "10:35 AM" }
    ]
    
    render inertia: 'Chat', props: {
      chatrooms: @chatrooms,
      messages: @messages,
      current_user: "You"
    }
  end
  
  def create_room
    new_room = { id: Time.current.to_i, name: params[:name] }
    redirect_to chat_path, notice: "Chatroom '#{params[:name]}' created successfully!"
  end
end