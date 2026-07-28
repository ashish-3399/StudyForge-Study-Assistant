import { useState, useCallback, useMemo, memo } from 'react';
import Flashcard from './Flashcard';

const Flashcards = memo(function Flashcards({ flashcards }) {
  const [index, setIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const total = flashcards.length;
  const current = useMemo(() => flashcards[index], [flashcards, index]);

  const goTo = useCallback((i) => {
    setIsFlipped(false);
    setIndex(i);
  }, []);

  const goPrev = useCallback(() => goTo(index > 0 ? index - 1 : total - 1), [index, total, goTo]);
  const goNext = useCallback(() => goTo(index < total - 1 ? index + 1 : 0), [index, total, goTo]);
  const toggleFlip = useCallback(() => setIsFlipped((prev) => !prev), []);

  return (
    <div className="animate-slide-up">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="theme-heading text-lg font-bold">Flashcards</h2>
        <div className="glass-pill rounded-full px-3 py-1 font-mono text-xs font-semibold">
          <span className="text-indigo-500">{String(index + 1).padStart(2, '0')}</span> / {String(total).padStart(2, '0')}
        </div>
      </div>

      <div className="mb-6 flex gap-1">
        {flashcards.map((_, i) => (
          <div
            key={i}
            className="h-1 flex-1 cursor-pointer rounded-full transition-all"
            onClick={() => goTo(i)}
            style={{ background: i <= index ? '#6366f1' : 'rgba(148,163,184,0.2)' }}
          />
        ))}
      </div>

      <Flashcard question={current.question} answer={current.answer} isFlipped={isFlipped} onFlip={toggleFlip} />

      <div className="mt-8 flex items-center justify-center gap-3">
        <button onClick={goPrev} className="btn-base glass-pill rounded-xl px-4 py-2.5 font-bold">←</button>
        <button onClick={toggleFlip} className="btn-base rounded-xl bg-indigo-600 px-8 py-2.5 text-sm font-bold text-white shadow-lg">Flip</button>
        <button onClick={goNext} className="btn-base glass-pill rounded-xl px-4 py-2.5 font-bold">→</button>
      </div>
    </div>
  );
});

export default Flashcards;
