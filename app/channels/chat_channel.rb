class ChatChannel < ApplicationCable::Channel
  def subscribed
    stream_from "chat_room_#{params[:room_id]}"
  end

  def unsubscribed
    # Any cleanup needed when channel is unsubscribed
  end

  def receive(data)
    chatroom = Chatroom.find(params[:room_id])
    user = User.find_by(name: data['user']) || User.create(name: data['user'])
    
    message = chatroom.messages.create!(
      content: data['content'],
      user: user
    )    
  end
end