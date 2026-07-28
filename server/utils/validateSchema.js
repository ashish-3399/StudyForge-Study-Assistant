/**
 * Validates that parsed JSON matches the expected study material schema.
 * Returns { valid, data, error }.
 */
const validateSchema = (data) => {
  if (!data || typeof data !== 'object') {
    return { valid: false, data: null, error: 'Response is not a valid object.' };
  }

  // Check flashcards array exists
  if (!Array.isArray(data.flashcards)) {
    return { valid: false, data: null, error: 'Missing "flashcards" array.' };
  }

  // Check quiz array exists
  if (!Array.isArray(data.quiz)) {
    return { valid: false, data: null, error: 'Missing "quiz" array.' };
  }

  // Check flashcards are non-empty
  if (data.flashcards.length === 0) {
    return { valid: false, data: null, error: 'No flashcards generated.' };
  }

  // Check quiz is non-empty
  if (data.quiz.length === 0) {
    return { valid: false, data: null, error: 'No quiz questions generated.' };
  }

  // Validate each flashcard has question and answer
  for (let i = 0; i < data.flashcards.length; i++) {
    const card = data.flashcards[i];
    if (!card.question || !card.answer) {
      return {
        valid: false,
        data: null,
        error: `Flashcard ${i + 1} is missing "question" or "answer".`,
      };
    }
  }

  // Validate each quiz item has question, 4 options, and a correct answer
  for (let i = 0; i < data.quiz.length; i++) {
    const q = data.quiz[i];
    if (!q.question || !Array.isArray(q.options) || !q.correct) {
      return {
        valid: false,
        data: null,
        error: `Quiz question ${i + 1} is missing required fields.`,
      };
    }
    if (q.options.length !== 4) {
      return {
        valid: false,
        data: null,
        error: `Quiz question ${i + 1} must have exactly 4 options.`,
      };
    }
    if (!q.options.includes(q.correct)) {
      return {
        valid: false,
        data: null,
        error: `Quiz question ${i + 1}: correct answer not found in options.`,
      };
    }
  }

  return { valid: true, data, error: null };
};

module.exports = { validateSchema };
