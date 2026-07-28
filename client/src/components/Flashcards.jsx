import { useState, useCallback, useMemo, memo } from 'react';
import Flashcard from './Flashcard';

const Flashcards = memo(function Flashcards({ flashcards }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const total = flashcards.length;
  const current = useMemo(() => flashcards[currentIndex], [flashcards, currentIndex]);

  const goTo = useCallback((index) => {
    setIsFlipped(false);
    setCurrentIndex(index);
  }, []);

  const goPrev = useCallback(() => {
    goTo(currentIndex > 0 ? currentIndex - 1 : total - 1);
  }, [currentIndex, total, goTo]);

  const goNext = useCallback(() => {
    goTo(currentIndex < total - 1 ? currentIndex + 1 : 0);
  }, [currentIndex, total, goTo]);

  const toggleFlip = useCallback(() => setIsFlipped((prev) => !prev), []);

  return (
    <div className="animate-slide-up">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg"
            style={{ background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.12)' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" style={{ color: '#818cf8' }}>
              <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="2" />
              <line x1="8" y1="2" x2="8" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <line x1="16" y1="2" x2="16" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <h2 className="text-lg font-bold text-white">Flashcards</h2>
        </div>
        <div className="flex items-center gap-2 rounded-full px-3.5 py-1.5"
          style={{ background: '#111623', border: '1px solid rgba(148,163,184,0.06)' }}>
          <span className="font-mono text-xs font-bold" style={{ color: '#818cf8' }}>
            {String(currentIndex + 1).padStart(2, '0')}
          </span>
          <span className="text-xs" style={{ color: '#334155' }}>/</span>
          <span className="font-mono text-xs" style={{ color: '#64748b' }}>
            {String(total).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Segmented progress */}
      <div className="mb-8 flex gap-1">
        {flashcards.map((_, i) => (
          <div
            key={i}
            className="h-[3px] flex-1 cursor-pointer rounded-full transition-all duration-300"
            onClick={() => goTo(i)}
            style={{
              background: i <= currentIndex
                ? 'linear-gradient(90deg, #6366f1, #8b5cf6)'
                : 'rgba(148,163,184,0.06)',
            }}
          />
        ))}
      </div>

      {/* Card */}
      <Flashcard
        question={current.question}
        answer={current.answer}
        isFlipped={isFlipped}
        onFlip={toggleFlip}
      />

      {/* Navigation */}
      <div className="mt-8 flex items-center justify-center gap-3">
        <button onClick={goPrev}
          className="btn-base flex h-11 w-11 items-center justify-center rounded-xl"
          style={{ background: '#111623', border: '1px solid rgba(148,163,184,0.06)', color: '#94a3b8' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        <button onClick={toggleFlip}
          className="btn-base flex items-center gap-2 rounded-xl px-8 py-2.5 text-sm font-semibold"
          style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: '#fff', boxShadow: '0 4px 16px rgba(99,102,241,0.25)' }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="17 1 21 5 17 9" />
            <path d="M3 11V9a4 4 0 014-4h14" />
            <polyline points="7 23 3 19 7 15" />
            <path d="M21 13v2a4 4 0 01-4 4H3" />
          </svg>
          Flip
        </button>

        <button onClick={goNext}
          className="btn-base flex h-11 w-11 items-center justify-center rounded-xl"
          style={{ background: '#111623', border: '1px solid rgba(148,163,184,0.06)', color: '#94a3b8' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>

      <p className="mt-4 text-center text-[10px] tracking-widest" style={{ color: '#334155' }}>
        CLICK CARD OR PRESS FLIP
      </p>
    </div>
  );
});

export default Flashcards;
