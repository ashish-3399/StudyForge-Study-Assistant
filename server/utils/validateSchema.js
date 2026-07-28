const validateSchema = (data) => {
  if (!data || typeof data !== 'object') return { valid: false, error: 'Data is not an object.' };

  const { flashcards, quiz } = data;
  if (!Array.isArray(flashcards) || flashcards.length === 0) return { valid: false, error: 'Flashcards array missing or empty.' };
  if (!Array.isArray(quiz) || quiz.length === 0) return { valid: false, error: 'Quiz array missing or empty.' };

  for (const card of flashcards) {
    if (!card.question || !card.answer) return { valid: false, error: 'Invalid flashcard format.' };
  }

  const LETTERS = ['A', 'B', 'C', 'D'];
  for (const q of quiz) {
    if (!q.question || !Array.isArray(q.options) || q.options.length !== 4 || !q.correct) {
      return { valid: false, error: 'Invalid quiz format.' };
    }

    const raw = String(q.correct).trim();
    const letterMatch = raw.match(/^(?:option\s+)?([a-d])$/i);
    if (letterMatch) {
      const idx = LETTERS.indexOf(letterMatch[1].toUpperCase());
      if (idx !== -1 && q.options[idx]) {
        q.correct = q.options[idx];
      }
    }
  }

  return { valid: true, data };
};

module.exports = { validateSchema };
