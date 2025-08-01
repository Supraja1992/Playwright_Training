import { test, expect } from '@playwright/test';
import { AccessToken, createNote } from './Base_Test';

test.describe('Update Notes API Testing', () => {
  const baseUrl = 'https://practice.expandtesting.com';
  let token;
  let noteId;

  test.beforeAll(async ({ request }) => {
    token = await AccessToken("Perf@abc.com", "test@abc", request);
    const note = await createNote(token, request);
    noteId = note.id;
    expect(noteId).toBeTruthy();
  });

  test('PUT Request - Update Notes', async ({ request }) => {
    const response = await request.put(`${baseUrl}/notes/api/notes/${noteId}`, {
      headers: {
        'x-auth-token': token,
      },
      data: {
        title: "Playwright_Notes_API_Updated-2",
        description: "Done via API_Update-2",
        category: "Home",
        completed: true
      },
    });

    const responseBody = await response.json();
    console.log("Updated Note:", responseBody);
    expect(response.status()).toBe(200);
    expect(responseBody.message).toBe('Note successfully Updated');
    expect(responseBody.data.title).toBe('Playwright_Notes_API_Updated-2');
  });
});
