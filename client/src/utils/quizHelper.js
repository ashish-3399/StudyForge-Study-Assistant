const LETTERS = ['A', 'B', 'C', 'D'];

export function getOptionDetails(q, rawAnswer) {
  if (!q || !Array.isArray(q.options)) {
    return { text: String(rawAnswer || ''), letter: '', index: -1, full: String(rawAnswer || '') };
  }

  const raw = String(rawAnswer || '').trim();
  if (!raw) {
    return { text: 'Not answered', letter: '', index: -1, full: 'Not answered' };
  }

  // 1. Check if raw matches single letter A, B, C, D (or Option A, Option B...)
  const letterMatch = raw.match(/^(?:option\s+)?([a-d])$/i);
  if (letterMatch) {
    const idx = LETTERS.indexOf(letterMatch[1].toUpperCase());
    if (idx !== -1 && q.options[idx]) {
      const letter = LETTERS[idx];
      const text = q.options[idx];
      return { text, letter, index: idx, full: `${letter}. ${text}` };
    }
  }

  // 2. Check if raw is a numeric index '0', '1', '2', '3' or number
  if (!isNaN(raw) && Number(raw) >= 0 && Number(raw) < q.options.length) {
    const idx = Number(raw);
    const letter = LETTERS[idx] || '';
    const text = q.options[idx];
    return { text, letter, index: idx, full: `${letter}. ${text}` };
  }

  // 3. Check if raw matches text in q.options
  const idx = q.options.findIndex((opt) => String(opt).trim().toLowerCase() === raw.toLowerCase());
  if (idx !== -1) {
    const letter = LETTERS[idx];
    const text = q.options[idx];
    return { text, letter, index: idx, full: `${letter}. ${text}` };
  }

  // 4. Check if raw starts with 'A. ', 'B) ', etc.
  const prefixMatch = raw.match(/^([a-d])[\s\.\)]+(.*)/i);
  if (prefixMatch) {
    const letter = prefixMatch[1].toUpperCase();
    const pIdx = LETTERS.indexOf(letter);
    if (pIdx !== -1 && q.options[pIdx]) {
      const text = q.options[pIdx];
      return { text, letter, index: pIdx, full: `${letter}. ${text}` };
    }
  }

  return { text: raw, letter: '', index: -1, full: raw };
}

export function isAnswerCorrect(q, userAnswer) {
  if (!q) return false;
  const userOpt = getOptionDetails(q, userAnswer);
  const correctOpt = getOptionDetails(q, q.correct);

  if (userOpt.index !== -1 && correctOpt.index !== -1) {
    return userOpt.index === correctOpt.index;
  }

  if (userOpt.text && correctOpt.text) {
    return userOpt.text.trim().toLowerCase() === correctOpt.text.trim().toLowerCase();
  }

  return false;
}
