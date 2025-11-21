import "dotenv/config";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const API_URL = `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;

/**
 * Summarizes a chat conversation using the Gemini REST API.
 * @param {Array<Object>} chatHistory - An array of chat messages.
 *   Each object should have `role` ('user' or 'model') and `parts` ([{ text: '...' }]).
 * @returns {Promise<string>} - The summarized text.
 */
export async function getChatSummary(chatHistory) {
  try {
    const prompt = `Summarize the following conversation in no more than 3-4 concise bullet points. Identify the main topics and any questions asked.

<conversation>
${chatHistory.map(msg => `${msg.role}: ${msg.parts[0].text}`).join('\n')}
</conversation>

Summary:`;

    const requestBody = {
      contents: [{
        parts: [{
          text: prompt
        }]
      }]
    };

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error("Gemini API Error:", errorData);
      throw new Error(`Gemini API request failed with status ${response.status}`);
    }

    const responseData = await response.json();
    const text = responseData.candidates[0].content.parts[0].text;
    return text.trim();
  } catch (error) {
    console.error("Error generating content:", error);
    throw new Error("Failed to generate summary from Gemini.");
  }
}
