class Shift < ApplicationRecord
    has_many :assignments, dependent: :destroy
    has_many :employees, through: :assignments
  
    validates :name, :start_time, :end_time, presence: true
  end
  