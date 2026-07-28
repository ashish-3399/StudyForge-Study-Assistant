const { generateStudyMaterial } = require('../services/groqService');

const VALID_DIFFICULTIES = ['Easy', 'Medium', 'Hard'];
const MIN_CARDS = 1;
const MAX_CARDS = 20;

/**
 * POST /api/generate
 * Validates the request body, calls the Groq service, and returns structured JSON.
 */
const generate = async (req, res, next) => {
  try {
    const { topic, difficulty, cards } = req.body;

    // --- Input validation ---
    if (!topic || typeof topic !== 'string' || topic.trim().length === 0) {
      return res.status(400).json({ error: 'Topic is required.' });
    }

    if (topic.trim().length > 200) {
      return res.status(400).json({ error: 'Topic must be under 200 characters.' });
    }

    if (!difficulty || !VALID_DIFFICULTIES.includes(difficulty)) {
      return res.status(400).json({
        error: `Difficulty must be one of: ${VALID_DIFFICULTIES.join(', ')}.`,
      });
    }

    const cardCount = Number(cards);
    if (!Number.isInteger(cardCount) || cardCount < MIN_CARDS || cardCount > MAX_CARDS) {
      return res.status(400).json({
        error: `Cards must be an integer between ${MIN_CARDS} and ${MAX_CARDS}.`,
      });
    }

    // --- Generate study material ---
    const data = await generateStudyMaterial(topic.trim(), difficulty, cardCount);

    return res.json(data);
  } catch (err) {
    next(err);
  }
};

module.exports = { generate };
