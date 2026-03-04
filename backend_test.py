#!/usr/bin/env python3

import requests
import json
import time
import uuid
import sys
from datetime import datetime

# Base URL from environment
BASE_URL = "https://growth-gate.preview.emergentagent.com"
API_BASE = f"{BASE_URL}/api"

class MindFarmAPITester:
    def __init__(self):
        self.base_url = API_BASE
        self.session = requests.Session()
        self.test_results = {}
        
    def log_test(self, test_name, success, message, details=None):
        """Log test results"""
        self.test_results[test_name] = {
            'success': success,
            'message': message,
            'details': details,
            'timestamp': datetime.now().isoformat()
        }
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status} - {test_name}: {message}")
        if details:
            print(f"   Details: {details}")
    
    def test_health_endpoint(self):
        """Test GET /api/health endpoint"""
        try:
            print("\n=== Testing Health Endpoint ===")
            response = self.session.get(f"{self.base_url}/health", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                
                # Check required fields
                required_fields = ['status', 'service', 'version', 'timestamp']
                missing_fields = [field for field in required_fields if field not in data]
                
                if missing_fields:
                    self.log_test("Health Endpoint - Fields", False, 
                                f"Missing fields: {missing_fields}", data)
                    return False
                
                # Check service name
                if data.get('service') == 'MindFarm API':
                    self.log_test("Health Endpoint - Service Name", True, 
                                "Service name is correct", data.get('service'))
                else:
                    self.log_test("Health Endpoint - Service Name", False, 
                                f"Expected 'MindFarm API', got '{data.get('service')}'", data)
                    return False
                
                # Check status
                if data.get('status') == 'healthy':
                    self.log_test("Health Endpoint - Status", True, 
                                "Status is healthy", data.get('status'))
                else:
                    self.log_test("Health Endpoint - Status", False, 
                                f"Expected 'healthy', got '{data.get('status')}'", data)
                    return False
                
                self.log_test("Health Endpoint", True, "All health checks passed", data)
                return True
            else:
                self.log_test("Health Endpoint", False, 
                            f"Expected status 200, got {response.status_code}", 
                            response.text)
                return False
                
        except requests.exceptions.RequestException as e:
            self.log_test("Health Endpoint", False, f"Request failed: {str(e)}")
            return False
        except Exception as e:
            self.log_test("Health Endpoint", False, f"Unexpected error: {str(e)}")
            return False
    
    def test_create_inquiry_valid(self):
        """Test POST /api/inquiries with valid data"""
        try:
            print("\n=== Testing Create Inquiry - Valid Data ===")
            
            # Use realistic data
            test_data = {
                "name": "Sarah Johnson",
                "email": "sarah.johnson@techcorp.com",
                "company": "TechCorp Solutions",
                "message": "I'm interested in learning more about your leadership mental fitness programs for our executive team. We have about 25 senior leaders who would benefit from this training."
            }
            
            response = self.session.post(
                f"{self.base_url}/inquiries",
                json=test_data,
                timeout=10,
                headers={'Content-Type': 'application/json'}
            )
            
            if response.status_code == 201:
                data = response.json()
                
                # Check response structure
                if 'success' in data and data['success'] and 'data' in data and 'id' in data['data']:
                    inquiry_id = data['data']['id']
                    
                    # Validate UUID format
                    try:
                        uuid.UUID(inquiry_id)
                        self.log_test("Create Inquiry - UUID Format", True, 
                                    "ID is valid UUID", inquiry_id)
                    except ValueError:
                        self.log_test("Create Inquiry - UUID Format", False, 
                                    f"ID is not valid UUID: {inquiry_id}")
                        return False, None
                    
                    self.log_test("Create Inquiry - Valid Data", True, 
                                "Inquiry created successfully", data)
                    return True, inquiry_id
                else:
                    self.log_test("Create Inquiry - Valid Data", False, 
                                "Invalid response structure", data)
                    return False, None
            else:
                self.log_test("Create Inquiry - Valid Data", False, 
                            f"Expected status 201, got {response.status_code}", 
                            response.text)
                return False, None
                
        except requests.exceptions.RequestException as e:
            self.log_test("Create Inquiry - Valid Data", False, f"Request failed: {str(e)}")
            return False, None
        except Exception as e:
            self.log_test("Create Inquiry - Valid Data", False, f"Unexpected error: {str(e)}")
            return False, None
    
    def test_create_inquiry_missing_fields(self):
        """Test POST /api/inquiries with missing required fields"""
        try:
            print("\n=== Testing Create Inquiry - Missing Required Fields ===")
            
            test_cases = [
                {"email": "test@example.com", "message": "Test message"},  # Missing name
                {"name": "John Doe", "message": "Test message"},  # Missing email
                {"name": "John Doe", "email": "test@example.com"},  # Missing message
                {"company": "Test Corp"},  # Missing all required fields
            ]
            
            all_passed = True
            
            for i, test_data in enumerate(test_cases):
                response = self.session.post(
                    f"{self.base_url}/inquiries",
                    json=test_data,
                    timeout=10,
                    headers={'Content-Type': 'application/json'}
                )
                
                if response.status_code == 400:
                    data = response.json()
                    if 'error' in data:
                        self.log_test(f"Create Inquiry - Missing Fields #{i+1}", True, 
                                    f"Correctly rejected with 400: {data['error']}")
                    else:
                        self.log_test(f"Create Inquiry - Missing Fields #{i+1}", False, 
                                    "Status 400 but no error message", data)
                        all_passed = False
                else:
                    self.log_test(f"Create Inquiry - Missing Fields #{i+1}", False, 
                                f"Expected status 400, got {response.status_code}", 
                                response.text)
                    all_passed = False
            
            return all_passed
                
        except requests.exceptions.RequestException as e:
            self.log_test("Create Inquiry - Missing Fields", False, f"Request failed: {str(e)}")
            return False
        except Exception as e:
            self.log_test("Create Inquiry - Missing Fields", False, f"Unexpected error: {str(e)}")
            return False
    
    def test_get_inquiries(self, expected_inquiry_id=None):
        """Test GET /api/inquiries endpoint"""
        try:
            print("\n=== Testing Get Inquiries ===")
            
            response = self.session.get(f"{self.base_url}/inquiries", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                
                # Check response structure
                if 'success' in data and data['success'] and 'data' in data:
                    inquiries = data['data']
                    
                    if isinstance(inquiries, list):
                        self.log_test("Get Inquiries - Response Format", True, 
                                    f"Retrieved {len(inquiries)} inquiries", len(inquiries))
                        
                        # If we have inquiries, check the structure and sorting
                        if inquiries:
                            first_inquiry = inquiries[0]
                            required_fields = ['id', 'name', 'email', 'message', 'created_at']
                            missing_fields = [field for field in required_fields if field not in first_inquiry]
                            
                            if missing_fields:
                                self.log_test("Get Inquiries - Field Structure", False, 
                                            f"Missing fields in inquiry: {missing_fields}", first_inquiry)
                                return False
                            
                            # Check if sorted by created_at desc (most recent first)
                            if len(inquiries) > 1:
                                is_sorted = all(
                                    inquiries[i]['created_at'] >= inquiries[i+1]['created_at']
                                    for i in range(len(inquiries)-1)
                                )
                                self.log_test("Get Inquiries - Sorting", is_sorted, 
                                            "Inquiries sorted by created_at desc" if is_sorted else "Inquiries not properly sorted")
                            
                            # Check if our created inquiry is present
                            if expected_inquiry_id:
                                found_inquiry = any(inq['id'] == expected_inquiry_id for inq in inquiries)
                                self.log_test("Get Inquiries - Created Inquiry Present", found_inquiry, 
                                            f"Created inquiry {'found' if found_inquiry else 'not found'} in results")
                        
                        self.log_test("Get Inquiries", True, "Successfully retrieved inquiries", data)
                        return True
                    else:
                        self.log_test("Get Inquiries", False, 
                                    "Data is not a list", type(inquiries))
                        return False
                else:
                    self.log_test("Get Inquiries", False, 
                                "Invalid response structure", data)
                    return False
            else:
                self.log_test("Get Inquiries", False, 
                            f"Expected status 200, got {response.status_code}", 
                            response.text)
                return False
                
        except requests.exceptions.RequestException as e:
            self.log_test("Get Inquiries", False, f"Request failed: {str(e)}")
            return False
        except Exception as e:
            self.log_test("Get Inquiries", False, f"Unexpected error: {str(e)}")
            return False
    
    def test_email_integration(self):
        """Test that Resend email integration works and doesn't break API"""
        try:
            print("\n=== Testing Email Integration (Resend) ===")
            print("Note: Testing API response only - actual email delivery cannot be verified")
            
            # Test data for email integration
            test_data = {
                "name": "Michael Chen",
                "email": "michael.chen@innovate.com", 
                "company": "Innovation Partners",
                "message": "We're interested in your corporate leadership mental fitness programs. Could you provide information about pricing and implementation for a team of 30 executives?"
            }
            
            # Measure response time to ensure email processing doesn't cause timeouts
            start_time = time.time()
            
            response = self.session.post(
                f"{self.base_url}/inquiries",
                json=test_data,
                timeout=20,  # Increased timeout for email processing
                headers={'Content-Type': 'application/json'}
            )
            
            end_time = time.time()
            response_time = end_time - start_time
            
            # Check API still works correctly
            if response.status_code == 201:
                data = response.json()
                
                # Verify response structure is intact
                if 'success' in data and data['success'] and 'data' in data and 'id' in data['data']:
                    self.log_test("Email Integration - API Response", True, 
                                f"API works correctly with email integration (Response time: {response_time:.2f}s)", 
                                f"ID: {data['data']['id']}")
                    
                    # Check if response time is reasonable (should be under 10 seconds)
                    if response_time <= 10:
                        self.log_test("Email Integration - Response Time", True, 
                                    f"Response time acceptable: {response_time:.2f}s")
                    else:
                        self.log_test("Email Integration - Response Time", False, 
                                    f"Response time too slow: {response_time:.2f}s")
                        return False
                    
                    self.log_test("Email Integration - Overall", True, 
                                "Email integration working correctly - API remains functional", 
                                "Email should be sent to rafi@mindfarminc.com")
                    return True
                else:
                    self.log_test("Email Integration - Overall", False, 
                                "Invalid response structure with email integration", data)
                    return False
            else:
                self.log_test("Email Integration - Overall", False, 
                            f"API failed with email integration - Expected 201, got {response.status_code}", 
                            response.text)
                return False
                
        except requests.exceptions.Timeout:
            self.log_test("Email Integration - Overall", False, 
                        "Request timed out - email processing may be causing issues")
            return False
        except requests.exceptions.RequestException as e:
            self.log_test("Email Integration - Overall", False, f"Request failed: {str(e)}")
            return False
        except Exception as e:
            self.log_test("Email Integration - Overall", False, f"Unexpected error: {str(e)}")
            return False

    def run_all_tests(self):
        """Run all backend API tests"""
        print("🚀 Starting MindFarm Backend API Tests")
        print(f"🌐 Base URL: {self.base_url}")
        print("=" * 60)
        
        # Test 1: Health endpoint
        health_result = self.test_health_endpoint()
        
        # Test 2: Create inquiry with valid data
        create_result, inquiry_id = self.test_create_inquiry_valid()
        
        # Test 3: Create inquiry with missing fields
        validation_result = self.test_create_inquiry_missing_fields()
        
        # Test 4: Get inquiries
        get_result = self.test_get_inquiries(inquiry_id if create_result else None)
        
        # Test 5: Email integration (NEW - this is the main focus)
        email_result = self.test_email_integration()
        
        # Summary
        print("\n" + "=" * 60)
        print("📊 TEST SUMMARY")
        print("=" * 60)
        
        total_tests = len(self.test_results)
        passed_tests = sum(1 for result in self.test_results.values() if result['success'])
        failed_tests = total_tests - passed_tests
        
        for test_name, result in self.test_results.items():
            status = "✅" if result['success'] else "❌"
            print(f"{status} {test_name}")
        
        print(f"\n📈 Results: {passed_tests}/{total_tests} tests passed")
        
        if failed_tests > 0:
            print(f"❌ {failed_tests} test(s) failed")
            return False
        else:
            print("✅ All tests passed!")
            return True

def main():
    """Main test execution"""
    tester = MindFarmAPITester()
    
    try:
        success = tester.run_all_tests()
        sys.exit(0 if success else 1)
    except Exception as e:
        print(f"❌ Test execution failed: {str(e)}")
        sys.exit(1)

if __name__ == "__main__":
    main()