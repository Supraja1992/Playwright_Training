import { test, expect } from '@playwright/test';

test.describe('Create Token - API Testing', () => {
  const baseUrl = 'https://practice.expandtesting.com';
  let uniqueEmail;
  const password = 'test@1234';

  test.beforeAll(async ({ request }) => {
    // Generate a unique email
        //   const d = new Date(); 
    //   let ms = d.getMilliseconds(); 
    //   const UserName = 'perftest' + ms; 
    //   const uniqueEmail = 'perftest10' + ms + '@abc.com' 
      
    const timestamp = Date.now(); 
    const userName = 'perftest' + timestamp;
    uniqueEmail = 'perftest10' + timestamp + '@abc.com';


    // Register the user
    const registerResponse = await request.post(`${baseUrl}/notes/api/users/register`, {
      data: {
        name: 'PerfTest',
        email: uniqueEmail,
        password: password,
      },
    });

    const registerBody = await registerResponse.json();
    expect(registerResponse.status()).toBe(201);
    expect(registerBody.message).toBe('User account created successfully');
    expect(registerBody.data.email).toBe(uniqueEmail);
  });

  test('Login with the registered user', async ({ request }) => {
    const loginResponse = await request.post(`${baseUrl}/notes/api/users/login`, {
      data: {
        email: uniqueEmail,
        password: password,
      },
    });

    const loginBody = await loginResponse.json();
    expect(loginResponse.status()).toBe(200);
    expect(loginBody.data.token).toBeTruthy();

    const token = loginBody.data.token;
    console.log('Auth Token:', token);
  });
});
