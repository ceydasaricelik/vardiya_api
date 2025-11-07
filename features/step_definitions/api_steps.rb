require 'json'
require 'net/http'

Given("the API is running") do
  @base_url = "http://localhost:3000"
end

When("I send a POST request to {string} with JSON:") do |path, string|
  uri = URI("#{@base_url}#{path}")
  header = { 'Content-Type': 'application/json' }
  @response = Net::HTTP.post(uri, string, header)
end

Then("the response status should be {int}") do |status_code|
  expect(@response.code.to_i).to eq(status_code)
end

Then("the response JSON should contain:") do |expected_json|
  expected_data = JSON.parse(expected_json)
  response_data = JSON.parse(@response.body)
  expected_data.each do |key, value|
    expect(response_data[key]).to eq(value)
  end
end
