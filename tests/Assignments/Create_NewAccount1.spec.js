import { test, expect } from '@playwright/test'

test.describe('Create Token - API Testing', () => {
  const baseUrl = 'https://practice.expandtesting.com';

  test('Register with a unique email each time', async ({ request }) => {
    // Generate a unique number for the email
    const timestamp = Date.now(); // e.g., 1722334720000 
    const emailIndex = timestamp % 10000; 
    const uniqueEmail = `perftesting${emailIndex}@abc.com`;
      
    const response = await request.post(`${baseUrl}/notes/api/users/register`, {
      data: {
        name: "PerfTest",
        email: uniqueEmail,
        password: "test@1234"
      },
    });

    const responseBody = await response.json();
    expect(response.status()).toBe(201);
    expect(responseBody.message).toBe("User account created successfully");
    expect(responseBody.data.email).toBe(uniqueEmail);
  });
});
