const { test, expect } = require('@playwright/test');
const users = require('../TestData/Login_Scenarios_Tcs.json');

test.describe('User Registration API Testing', () => {
  const baseUrl = 'https://practice.expandtesting.com';

  users.forEach((user, index) => {
    test(`POST Request - Register User ${index + 1}: ${user.email}`, async ({ request }) => {
      const response = await request.post(`${baseUrl}/notes/api/users/register`, {
        data: {
          name: user.name,
          email: user.email,
          password: user.password
        }
      });

      const responseBody = await response.json();
      console.log(`Response for ${user.email}:`, responseBody);

      // Determine expected status code
      const expectedStatus = user.message === "User account created successfully" ? 201 : 400;
      expect(response.status()).toBe(expectedStatus);

      // Match expected message
      expect(responseBody.message).toBe(user.message);
    });
  });
});
