const buildPrompt = (topic, difficulty, cards) => {
  const systemMessage = `You are an expert tutor. Output strictly valid JSON matching this schema:
{
  "flashcards": [ { "question": "string", "answer": "string" } ],
  "quiz": [ { "question": "string", "options": ["A", "B", "C", "D"], "correct": "exact string match from options" } ]
}`;

  const userMessage = `Topic: "${topic}", Difficulty: "${difficulty}", Flashcard Count: ${cards}, Quiz Question Count: ${cards}. Output JSON only without any markdown formatting or extra text.`;

  return { systemMessage, userMessage };
};

module.exports = { buildPrompt };
