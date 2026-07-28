const Groq = require('groq-sdk');
const { buildPrompt } = require('../prompts/studyPrompt');
const { validateSchema } = require('../utils/validateSchema');

// Lazy singleton — avoids crash at import time when GROQ_API_KEY is missing
let groq = null;

const getGroqClient = () => {
  if (!groq) {
    if (!process.env.GROQ_API_KEY) {
      const error = new Error('GROQ_API_KEY is not configured on the server.');
      error.statusCode = 500;
      error.isOperational = true;
      throw error;
    }
    groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
  }
  return groq;
};

/**
 * Calls the Groq API to generate study material, then validates the response.
 * Throws operational errors for invalid/empty/malformed responses.
 */
const generateStudyMaterial = async (topic, difficulty, cards) => {
  const { systemMessage, userMessage } = buildPrompt(topic, difficulty, cards);
  const client = getGroqClient();

  let completion;
  try {
    completion = await client.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [
        { role: 'system', content: systemMessage },
        { role: 'user', content: userMessage },
      ],
      temperature: 0.7,
      max_tokens: 4096,
      response_format: { type: 'json_object' },
    });
  } catch (err) {
    const error = new Error('Unable to contact AI. Please try again later.');
    error.statusCode = 502;
    error.isOperational = true;
    throw error;
  }

  const rawContent = completion?.choices?.[0]?.message?.content;

  if (!rawContent || rawContent.trim().length === 0) {
    const error = new Error('AI returned an empty response.');
    error.statusCode = 502;
    error.isOperational = true;
    throw error;
  }

  // Parse JSON — handle invalid responses
  let parsed;
  try {
    parsed = JSON.parse(rawContent);
  } catch {
    const error = new Error('AI returned an invalid response. Please retry.');
    error.statusCode = 502;
    error.isOperational = true;
    throw error;
  }

  // Validate schema
  const { valid, data, error: schemaError } = validateSchema(parsed);
  if (!valid) {
    const error = new Error(schemaError || 'Unexpected AI response.');
    error.statusCode = 502;
    error.isOperational = true;
    throw error;
  }

  return data;
};

module.exports = { generateStudyMaterial };
