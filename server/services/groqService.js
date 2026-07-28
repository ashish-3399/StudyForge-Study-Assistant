const Groq = require('groq-sdk');
const { buildPrompt } = require('../prompts/studyPrompt');
const { validateSchema } = require('../utils/validateSchema');

let groq = null;
const getClient = () => {
  if (!groq) {
    if (!process.env.GROQ_API_KEY) {
      const err = new Error('GROQ_API_KEY is missing on server.');
      err.statusCode = 500;
      throw err;
    }
    groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
  }
  return groq;
};

const generateStudyMaterial = async (topic, difficulty, cards) => {
  const { systemMessage, userMessage } = buildPrompt(topic, difficulty, cards);
  const client = getClient();

  const completion = await client.chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    messages: [
      { role: 'system', content: systemMessage },
      { role: 'user', content: userMessage },
    ],
    temperature: 0.7,
    response_format: { type: 'json_object' },
  });

  const raw = completion?.choices?.[0]?.message?.content;
  if (!raw) {
    const err = new Error('Empty AI response.');
    err.statusCode = 502;
    throw err;
  }

  const parsed = JSON.parse(raw);
  const { valid, data, error } = validateSchema(parsed);
  if (!valid) {
    const err = new Error(error || 'Invalid schema from AI.');
    err.statusCode = 502;
    throw err;
  }
  return data;
};

module.exports = { generateStudyMaterial };
