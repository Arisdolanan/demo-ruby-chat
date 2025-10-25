Rails.application.routes.draw do
  get 'inertia-example', to: 'inertia_example#index'
  get 'chat', to: 'chat#index'
  get 'chat/messages', to: 'chat#messages'
  post 'chat/create_room', to: 'chat#create_room'
  post 'chat/set_user_name', to: 'chat#set_user_name'
  root 'chat#index'
  
  # Health check endpoint
  get 'health', to: 'application#health'
  
  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  get "up" => "rails/health#show", as: :rails_health_check

  # Render dynamic PWA files from app/views/pwa/* (remember to link manifest in application.html.erb)
  # get "manifest" => "rails/pwa#manifest", as: :pwa_manifest
  # get "service-worker" => "rails/pwa#service_worker", as: :pwa_service_worker
end