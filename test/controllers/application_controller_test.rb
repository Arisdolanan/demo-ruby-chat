require "test_helper"

class ApplicationControllerTest < ActionDispatch::IntegrationTest
  test "should return health status" do
    get health_url
    assert_response :success
    json_response = JSON.parse(response.body)
    assert_equal "ok", json_response["status"]
    assert json_response["timestamp"]
  end
end