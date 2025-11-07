Rails.application.routes.draw do
  namespace :api do
    namespace :v1 do
      resources :employees
      resources :shifts
      resources :assignments
    end
  end
end
