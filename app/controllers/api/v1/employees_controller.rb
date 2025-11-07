module Api
  module V1
    class EmployeesController < ApplicationController
      before_action :set_employee, only: %i[show update destroy]

      def index
        render json: Employee.all
      end

      def show
        if @employee
          render json: @employee
        else
          render json: { error: 'Record not found' }, status: :not_found
        end
      end

      def create
        Rails.logger.info("[EMPLOYEES] Create params: #{params.inspect}")
        @employee = Employee.new(employee_params)

        if @employee.save
          stabilize
          render json: @employee, status: :created
        else
          render json: { error: 'Validation failed', details: @employee.errors.full_messages }, status: :unprocessable_entity
        end
      end

      def update
        if @employee&.update(employee_params)
          stabilize
          render json: @employee, status: :ok
        else
          render json: { error: 'Record not found or update failed' }, status: :not_found
        end
      end

      def destroy
        if @employee&.destroy
          stabilize
        end

        head :no_content
      end

      private

      def set_employee
        @employee = Employee.find_by(id: params[:id])
      end

      def employee_params
        params.require(:employee).permit(:name, :position)
      rescue ActionController::ParameterMissing
        {}
      end
    end
  end
end
