// const { test, expect }= require('@playwright/test')

// async function AccessToken(email, password, request) {
//     const baseUrl = 'https://practice.expandtesting.com'
//     console.log("Getting Access Token....")
//     let token;
//     const response = await request.post(`${baseUrl}/notes/api/users/login`, {
//       data: {
//         "email": email,
//         "password": password
//       },
//     })
//     const responseBody = JSON.parse(await response.text())
//     expect(response.status()).toBe(200)
//     expect(responseBody.data.token).toBeTruthy()
//     token = responseBody.data.token
//     console.log(token)
//     return token
// }
// async function deleteAllNotes(token, request) {
//     const baseUrl = 'https://practice.expandtesting.com';
//     console.log('Deleting all notes...');
//     // Fetch existing notes
//     const response = await request.get(`${baseUrl}/notes/api/notes`, {
//         headers: {
//             'Content-Type': 'application/json',
//             'x-auth-token': token
//         }
//     });
//     expect(response.status()).toBe(200);
//     const responseBody = JSON.parse(await response.text());
//     const notesIds = responseBody.data.map(note => note.id);
//     // Loop through each note ID and delete it
//     for (const noteId of notesIds) {
//         const deleteResponse = await request.delete(`${baseUrl}/notes/api/notes/${noteId}`, {
//             headers: {
//                 'x-auth-token': token
//             }
//         });
//         expect(deleteResponse.status()).toBe(200); // Assuming 200 is the success status for deletion
//         console.log(`Deleted note ID: ${noteId}`);
//     }
// }

// export{AccessToken}
// export { deleteAllNotes };

//-------------------------------------------------------------------------------------

//Basetest for login and create notes
const { expect } = require('@playwright/test');

const baseUrl = 'https://practice.expandtesting.com';

async function AccessToken(email, password, request) {
  console.log("Getting Access Token....");
  const response = await request.post(`${baseUrl}/notes/api/users/login`, {
    data: {
      email,
      password
    },
  });

  const responseBody = await response.json();
  expect(response.status()).toBe(200);
  expect(responseBody.data.token).toBeTruthy();

  const token = responseBody.data.token;
  console.log("Access Token:", token);
  return token;
}

async function createNote(token, request) {
  console.log("Creating Note....");
  const response = await request.post(`${baseUrl}/notes/api/notes`, {
    headers: {
      'x-auth-token': token,
    },
    data: {
      title: "Playwright_Notes_API",
      description: "Done via API",
      category: "Work"
    },
  });

  const responseBody = await response.json();
  expect(response.status()).toBe(200);
  expect(responseBody.message).toBe('Note successfully created');
  expect(responseBody.data.title).toBe('Playwright_Notes_API');

  console.log("Note Created:", responseBody.data);
  return responseBody.data; // return full note data including ID
}

 export  { AccessToken } 
 export  { createNote };
