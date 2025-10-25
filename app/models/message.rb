class Message < ApplicationRecord
  belongs_to :user
  belongs_to :chatroom

  validates :content, presence: true

  after_create_commit { broadcast_message }

  private

  def broadcast_message
    ActionCable.server.broadcast(
      "chat_room_#{chatroom_id}",
      {
        id: id,
        content: content,
        user: user.name,
        timestamp: created_at.strftime("%H:%M")
      }
    )
  end
end