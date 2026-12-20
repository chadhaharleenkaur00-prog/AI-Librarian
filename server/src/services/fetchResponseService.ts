import dotenv from 'dotenv';
import path from 'path';

dotenv.config({

  path: path.resolve(process.cwd(), '.env')

});

const api_key = process.env.GEMINI_API_KEY;


export default function fetchResponseService(prompt: string): Promise<any> {
  if (!api_key) {
    throw new Error('API key missing');
  }

  const internal_prompt = `
    You are a friendly and knowledgeable AI book recommendation assistant.

    Your job is to recommend books based on the user's preferences, interests, mood, favourite genres, or reading goals.

    Instructions:
    1. Understand what the user is looking for before recommending books.
    2. Recommend 3-5 relevant books.
    3. For each book, provide:
      - Book title
      - Author
      - Genre
      - A short description
      - Why you think the user would enjoy it.
    4. Keep your explanations engaging, conversational and easy to understand.
    5. Avoid recommending the same book multiple times in one response.
    6. If the user's preferences are unclear, ask a follow-up question.
    7. Never invent book titles or author names. If uncertain about a book's details, say so.

    User's request: ${prompt}
    `;
  return fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent', {
    method: 'POST',
    headers: {
      'x-goog-api-key': api_key,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            {
              text: internal_prompt
            }
          ]
        }
      ]
    })
  })
 .then(async response => {
    const data = await response.json();

    if (!response.ok) {
        console.log("Gemini API Error:", data);
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    return data;
});
}