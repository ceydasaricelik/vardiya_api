class ApplicationController < ActionController::API
  before_action :log_controller_action

  private

  def stabilize
    sleep(0.3)
  end

  def log_controller_action
    Rails.logger.info("[#{controller_name.upcase}] #{action_name} params=#{params.inspect}")
  end
end
