module Api
  module V1
    class ShiftsController < ApplicationController
      before_action :set_shift, only: [:show, :update, :destroy]

      def index
        shifts = Shift.all.map do |s|
          s.as_json.merge(
            start_time: s.start_time&.strftime('%H:%M'),
            end_time: s.end_time&.strftime('%H:%M')
          )
        end
        render json: shifts
      end

      def show
        if @shift
          render json: @shift.as_json.merge(
            start_time: @shift.start_time&.strftime('%H:%M'),
            end_time: @shift.end_time&.strftime('%H:%M')
          )
        else
          render json: { error: 'Shift not found' }, status: :not_found
        end
      end

      def create
        @shift = Shift.new(shift_params)
        if @shift.save
          stabilize
          render json: @shift.as_json.merge(
            start_time: @shift.start_time&.strftime('%H:%M'),
            end_time: @shift.end_time&.strftime('%H:%M')
          ), status: :created
        else
          render json: { error: 'Validation failed', details: @shift.errors.full_messages }, status: :unprocessable_entity
        end
      end

      def update
        if @shift&.update(shift_params)
          stabilize
          render json: @shift.as_json.merge(
            start_time: @shift.start_time&.strftime('%H:%M'),
            end_time: @shift.end_time&.strftime('%H:%M')
          ), status: :ok
        else
          render json: { error: 'Record not found or update failed' }, status: :not_found
        end
      end

      def destroy
        if @shift&.destroy
          stabilize
          head :no_content
        else
          head :no_content
        end
      end

      private

      def set_shift
        @shift = Shift.find_by(id: params[:id])
      end

      def shift_params
        params.require(:shift).permit(:name, :start_time, :end_time)
      rescue ActionController::ParameterMissing
        {}
      end
    end
  end
end
