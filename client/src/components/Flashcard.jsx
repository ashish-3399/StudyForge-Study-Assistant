import { memo } from 'react';

const Flashcard = memo(function Flashcard({ question, answer, isFlipped, onFlip }) {
  return (
    <div className="flip-card mx-auto h-80 w-full max-w-xl cursor-pointer sm:h-[22rem]" onClick={onFlip}>
      <div className={`flip-card-inner h-full w-full ${isFlipped ? 'flipped' : ''}`}>

        {/* Front — Question */}
        <div className="flip-card-front">
          <div
            className="theme-panel flex h-full flex-col items-center justify-center rounded-3xl p-8 text-center"
            style={{
              borderColor: 'rgba(99, 102, 241, 0.3)',
            }}
          >
            <div className="glass-pill mb-5 flex items-center gap-2 rounded-full px-3.5 py-1">
              <div className="h-1.5 w-1.5 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.8)]" />
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-indigo-500">
                Question
              </span>
            </div>
            <p className="theme-heading max-w-md text-lg font-semibold leading-relaxed sm:text-xl">
              {question}
            </p>
            <span className="theme-muted mt-6 font-mono text-[11px]">Tap to reveal answer ↺</span>
          </div>
        </div>

        {/* Back — Answer */}
        <div className="flip-card-back">
          <div
            className="theme-panel flex h-full flex-col items-center justify-center rounded-3xl p-8 text-center"
            style={{
              borderColor: 'rgba(16, 185, 129, 0.3)',
            }}
          >
            <div className="glass-pill mb-5 flex items-center gap-2 rounded-full px-3.5 py-1">
              <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-emerald-600">
                Answer
              </span>
            </div>
            <p className="theme-heading max-w-md text-base font-medium leading-relaxed sm:text-lg">
              {answer}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
});

export default Flashcard;
