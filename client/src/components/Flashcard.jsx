import { memo } from 'react';

const Flashcard = memo(function Flashcard({ question, answer, isFlipped, onFlip }) {
  return (
    <div className="flip-card mx-auto h-80 w-full max-w-xl cursor-pointer sm:h-[22rem]" onClick={onFlip}>
      <div className={`flip-card-inner h-full w-full ${isFlipped ? 'flipped' : ''}`}>
        {/* Question Front */}
        <div className="flip-card-front">
          <div className="theme-panel flex h-full flex-col items-center justify-center rounded-3xl p-8 text-center border-indigo-500/30">
            <div className="glass-pill mb-4 flex items-center gap-2 rounded-full px-3 py-1">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-indigo-500">Question</span>
            </div>
            <p className="theme-heading text-lg font-semibold leading-relaxed sm:text-xl">{question}</p>
            <span className="theme-muted mt-6 font-mono text-[11px]">Click or press Flip to reveal ↺</span>
          </div>
        </div>
        {/* Answer Back */}
        <div className="flip-card-back">
          <div className="theme-panel flex h-full flex-col items-center justify-center rounded-3xl p-8 text-center border-emerald-500/30">
            <div className="glass-pill mb-4 flex items-center gap-2 rounded-full px-3 py-1">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-500">Answer</span>
            </div>
            <p className="theme-heading text-base font-medium leading-relaxed sm:text-lg">{answer}</p>
          </div>
        </div>
      </div>
    </div>
  );
});

export default Flashcard;
