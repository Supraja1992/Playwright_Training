import { test, expect } from '@playwright/test';
import { AccessToken, createNote } from './Base_Test';

test.describe('Get Note By ID API Testing', () => {
  const baseUrl = 'https://practice.expandtesting.com';
  let token;
  let noteId;

  test.beforeAll(async ({ request }) => {
    token = await AccessToken("Perf@abc.com", "test@abc", request);
    const note = await createNote(token, request);
    noteId = note.id;
    expect(noteId).toBeTruthy();
  });

  test('GET Request - Get Note By ID', async ({ request }) => {
    const response = await request.get(`${baseUrl}/notes/api/notes/${noteId}`, {
      headers: {
        'x-auth-token': token,
      },
    });

    const responseBody = await response.json();
    console.log("Retrieved Note:", responseBody);
    expect(response.status()).toBe(200);
    expect(responseBody.message).toBe('Note successfully retrieved');
    expect(responseBody.data.id).toBe(noteId);
    expect(responseBody.data.title).toBe('Playwright_Notes_API');
    expect(responseBody.data.description).toBe('Done via API');
    expect(responseBody.data.category).toBe('Work');
  });
});
