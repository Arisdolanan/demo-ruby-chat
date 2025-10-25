class User < ApplicationRecord
  has_many :messages, dependent: :destroy
  has_many :chatroom_users, dependent: :destroy
  has_many :chatrooms, through: :chatroom_users

  validates :name, presence: true, uniqueness: true
end