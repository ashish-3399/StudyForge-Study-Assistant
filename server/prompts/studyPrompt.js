/**
 * Builds the system and user messages for the Groq API call.
 * The prompt strictly enforces JSON-only output matching the required schema.
 */
const buildPrompt = (topic, difficulty, cards) => {
  const difficultyGuide = {
    Easy: 'Use simple, beginner-friendly language. Questions should test basic recall and fundamental concepts.',
    Medium: 'Use intermediate-level language. Questions should test understanding, application, and connections between concepts.',
    Hard: 'Use advanced, technical language. Questions should test deep understanding, analysis, edge cases, and nuanced distinctions.',
  };

  const systemMessage = `You are a study material generator. You MUST output ONLY valid JSON. 
No markdown. No explanations. No code fences. No extra text before or after the JSON.

The JSON MUST follow this EXACT schema:
{
  "flashcards": [
    { "question": "string", "answer": "string" }
  ],
  "quiz": [
    { "question": "string", "options": ["string", "string", "string", "string"], "correct": "string" }
  ]
}

Rules:
- "flashcards" must contain exactly ${cards} items.
- "quiz" must contain exactly ${cards} items.
- Each quiz question must have exactly 4 options.
- The "correct" field must exactly match one of the 4 options.
- All questions must be unique — no duplicates between flashcards and quiz.
- Difficulty level: ${difficulty}. ${difficultyGuide[difficulty]}
- Output ONLY the JSON object. Nothing else.`;

  const userMessage = `Generate study material for the topic: "${topic}"`;

  return { systemMessage, userMessage };
};

module.exports = { buildPrompt };
