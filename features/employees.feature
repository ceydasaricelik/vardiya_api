Feature: Manage Employees
  In order to organize work shifts
  As an API client
  I want to be able to create and view employees via the API

  Scenario: Successfully create an employee
    Given the API is running
    When I send a POST request to "/api/v1/employees" with JSON:
      """
      {
        "employee": {
          "name": "Ceyda Sarıçelik",
          "position": "Backend Developer"
        }
      }
      """
    Then the response status should be 201
    And the response JSON should contain:
      """
      {
        "name": "Ceyda Sarıçelik",
        "position": "Backend Developer"
      }
      """
