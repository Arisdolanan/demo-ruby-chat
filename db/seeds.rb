# This file should ensure the existence of records required to run the application in every environment (production,
# development, test). The code here should be idempotent so that it can be executed at any point in every environment.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).
#
# Example:
#
#   ["Action", "Comedy", "Drama", "Horror"].each do |genre_name|
#     MovieGenre.find_or_create_by!(name: genre_name)
#   end

# Create users
users = [
  { name: "Alice" },
  { name: "Bob" },
  { name: "Charlie" },
  { name: "You" }
]

users.each do |user_data|
  User.find_or_create_by!(name: user_data[:name])
end

# Create chatrooms
chatrooms = [
  { name: "General" },
  { name: "Random" },
  { name: "Tech Talk" }
]

chatrooms.each do |chatroom_data|
  Chatroom.find_or_create_by!(name: chatroom_data[:name])
end

User.all.each do |user|
  Chatroom.all.each do |chatroom|
    ChatroomUser.find_or_create_by!(user: user, chatroom: chatroom)
  end
end

if Message.count == 0
  general_room = Chatroom.find_by(name: "General")
  alice = User.find_by(name: "Alice")
  bob = User.find_by(name: "Bob")
  charlie = User.find_by(name: "Charlie")
  
  Message.create!(
    content: "Hello everyone!",
    user: alice,
    chatroom: general_room
  )
  
  Message.create!(
    content: "Hi Alice! How are you?",
    user: bob,
    chatroom: general_room
  )
  
  Message.create!(
    content: "Great to be here!",
    user: charlie,
    chatroom: general_room
  )
end