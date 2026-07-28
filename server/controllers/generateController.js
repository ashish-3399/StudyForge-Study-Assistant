const { generateStudyMaterial } = require('../services/groqService');

const handleGenerate = async (req, res, next) => {
  try {
    const { topic, difficulty = 'Medium', cards = 10 } = req.body;
    if (!topic || typeof topic !== 'string' || topic.trim().length === 0) {
      const err = new Error('Topic is required.');
      err.statusCode = 400;
      throw err;
    }
    const result = await generateStudyMaterial(topic.trim(), difficulty, cards);
    res.json(result);
  } catch (error) {
    next(error);
  }
};

module.exports = { handleGenerate };
