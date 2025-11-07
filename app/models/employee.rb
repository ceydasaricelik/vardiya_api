class Employee < ApplicationRecord
    has_many :assignments, dependent: :destroy
    has_many :shifts, through: :assignments
  
    validates :name, :position, presence: true
  end
  