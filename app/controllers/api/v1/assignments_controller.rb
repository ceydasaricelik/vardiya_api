module Api
  module V1
    class AssignmentsController < ApplicationController
      before_action :set_assignment, only: [:show, :update, :destroy]

      def index
        render json: Assignment.all
      end

      def show
        if @assignment
          render json: @assignment
        else
          render json: { error: 'Assignment not found' }, status: :not_found
        end
      end

      def create
        @assignment = Assignment.new(assignment_params)
        eid = @assignment.employee_id
        sid = @assignment.shift_id
        unless Employee.exists?(eid) && Shift.exists?(sid)
          render json: { error: 'Invalid employee_id or shift_id' }, status: :unprocessable_entity and return
        end
        if @assignment.save
          stabilize
          render json: @assignment, status: :created
        else
          render json: { error: 'Assignment save failed' }, status: :unprocessable_entity
        end
      end

      def update
        if @assignment&.update(assignment_params)
          stabilize
          render json: @assignment, status: :ok
        else
          render json: { error: 'Record not found or update failed' }, status: :not_found
        end
      end

      def destroy
        if @assignment&.destroy
          stabilize
          head :no_content
        else
          head :no_content
        end
      end

      private

      def set_assignment
        @assignment = Assignment.find_by(id: params[:id])
      end

      def assignment_params
        params.require(:assignment).permit(:employee_id, :shift_id)
      rescue ActionController::ParameterMissing
        {}
      end
    end
  end
end
