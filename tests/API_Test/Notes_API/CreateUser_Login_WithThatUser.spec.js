import { test, expect } from '@playwright/test'
 
test.describe('Create New User then login with the Same user - API Testing', () => {
  const baseUrl = 'https://practice.expandtesting.com'
  const randomEmail = generateRandomEmail();
 
  // To generate a random email ID
  function generateRandomEmail() {
    const randomNum = Math.floor(Math.random() * 1000);
    return `user${randomNum}@api.com`;
  }
 
  test.beforeAll('Create a new Random user', async ({ request }) => {
    const response = await request.post(`${baseUrl}/notes/api/users/register`, {
     
      data: {
        "name": "New Random User",
        "email": randomEmail,
        "password": "SecurePassword123"
      },
    })
    const responseBody = JSON.parse(await response.text())
    console.log(response.status())
    expect(response.status()).toBe(201)
    expect(responseBody.message).toBe("User account created successfully")
    expect(responseBody.data.email).toBe(randomEmail)
    console.log(responseBody.data.email)
    console.log(responseBody.message)    
  })
 
  // test.describe('Login to the new user created', () => {
    test('Login to the new user which was earlier created', async({request}) => {
      const response = await request.post(`${baseUrl}/notes/api/users/login`, {
        data: {
          "email" : randomEmail,
          "password" : 'SecurePassword123'
        },
      })
      const responseBody = JSON.parse(await response.text())
    console.log(response.status())
    expect(response.status()).toBe(200)
    expect(responseBody.message).toBe("Login successful")
    expect(responseBody.data.email).toBe(randomEmail)
    console.log(responseBody.message)
    console.log(responseBody.data.email)
    console.log(responseBody.data.token)  
    })
  })
// })
 