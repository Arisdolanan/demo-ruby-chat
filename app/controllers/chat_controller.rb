class ChatController < ApplicationController
  def index
    # Set a default user if not already set
    session[:user_name] ||= "User#{rand(1000..9999)}"
    
    @chatrooms = Chatroom.all
    @messages = Message.includes(:user).where(chatroom: @chatrooms.first).order(:created_at) if @chatrooms.any?
    
    render inertia: 'Chat', props: {
      chatrooms: @chatrooms.map { |room| { id: room.id, name: room.name } },
      messages: @messages&.map { |msg| { 
        id: msg.id, 
        user: msg.user.name, 
        content: msg.content, 
        timestamp: msg.created_at.strftime("%H:%M") 
      } } || [],
      current_user: session[:user_name]
    }
  end
  
  def messages
    chatroom = Chatroom.find(params[:room_id])
    messages = Message.includes(:user).where(chatroom: chatroom).order(:created_at)
    
    render json: messages.map { |msg| { 
      id: msg.id, 
      user: msg.user.name, 
      content: msg.content, 
      timestamp: msg.created_at.strftime("%H:%M") 
    } }
  end
  
  def create_room
    @chatroom = Chatroom.new(name: params[:name])
    
    if @chatroom.save
      # Add all existing users to this new chatroom
      User.all.each do |user|
        ChatroomUser.create(user: user, chatroom: @chatroom)
      end
      
      redirect_to chat_path, notice: "Chatroom '#{@chatroom.name}' created successfully!"
    else
      redirect_to chat_path, alert: "Failed to create chatroom: #{@chatroom.errors.full_messages.join(', ')}"
    end
  end
  
  def set_user_name
    session[:user_name] = params[:user_name] if params[:user_name].present?
    redirect_to chat_path
  end
end