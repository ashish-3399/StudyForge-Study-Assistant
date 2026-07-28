import { useState, useCallback, useMemo, memo } from 'react';
import QuizResult from './QuizResult';
import { isAnswerCorrect } from '../utils/quizHelper';

const OPTION_COLORS = [
  { active: '#6366f1', bg: 'rgba(99,102,241,0.08)', border: 'rgba(99,102,241,0.25)' },
  { active: '#8b5cf6', bg: 'rgba(139,92,246,0.08)', border: 'rgba(139,92,246,0.25)' },
  { active: '#a78bfa', bg: 'rgba(167,139,250,0.08)', border: 'rgba(167,139,250,0.25)' },
  { active: '#c084fc', bg: 'rgba(192,132,252,0.08)', border: 'rgba(192,132,252,0.25)' },
];
const LETTERS = ['A', 'B', 'C', 'D'];

const Quiz = memo(function Quiz({ quiz }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [activeQuiz, setActiveQuiz] = useState(quiz);

  const total = activeQuiz.length;
  const current = useMemo(() => activeQuiz[currentIndex], [activeQuiz, currentIndex]);
  const selectedOption = userAnswers[currentIndex] ?? null;

  const selectOption = useCallback(
    (option) => setUserAnswers((prev) => ({ ...prev, [currentIndex]: option })),
    [currentIndex]
  );

  const goPrev = useCallback(() => { if (currentIndex > 0) setCurrentIndex((i) => i - 1); }, [currentIndex]);
  const goNext = useCallback(() => { if (currentIndex < total - 1) setCurrentIndex((i) => i + 1); }, [currentIndex, total]);
  const handleFinish = useCallback(() => setShowResult(true), []);

  const answeredCount = useMemo(() => Object.keys(userAnswers).length, [userAnswers]);
  const allAnswered = answeredCount === total;

  const handleRetryWrong = useCallback(() => {
    const wrong = activeQuiz.filter((q, i) => !isAnswerCorrect(q, userAnswers[i]));
    if (wrong.length === 0) return;
    setActiveQuiz(wrong);
    setUserAnswers({});
    setCurrentIndex(0);
    setShowResult(false);
  }, [activeQuiz, userAnswers]);

  const handleRestart = useCallback(() => {
    setActiveQuiz(quiz);
    setUserAnswers({});
    setCurrentIndex(0);
    setShowResult(false);
  }, [quiz]);

  if (showResult) {
    return <QuizResult quiz={activeQuiz} userAnswers={userAnswers} onRetryWrong={handleRetryWrong} onRestart={handleRestart} />;
  }

  return (
    <div className="animate-slide-up">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg"
            style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" style={{ color: '#f59e0b' }}>
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
              <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <circle cx="12" cy="17" r="0.5" fill="currentColor" stroke="currentColor" />
            </svg>
          </div>
          <h2 className="theme-heading text-lg font-bold">Quiz</h2>
        </div>
        <div className="flex items-center gap-3">
          <span className="theme-muted font-mono text-[10px]">
            {answeredCount}/{total} answered
          </span>
          <div className="glass-pill flex items-center gap-2 rounded-full px-3.5 py-1.5">
            <span className="font-mono text-xs font-bold text-amber-500">
              {String(currentIndex + 1).padStart(2, '0')}
            </span>
            <span className="theme-muted text-xs">/</span>
            <span className="theme-muted font-mono text-xs">
              {String(total).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>

      {/* Segmented progress */}
      <div className="mb-8 flex gap-1">
        {activeQuiz.map((_, i) => {
          const isAnswered = userAnswers[i] !== undefined;
          const isCurrent = i === currentIndex;
          return (
            <div key={i}
              className="h-[3px] flex-1 cursor-pointer rounded-full transition-all duration-300"
              onClick={() => setCurrentIndex(i)}
              style={{
                background: isCurrent ? 'linear-gradient(90deg, #f59e0b, #d97706)'
                  : isAnswered ? 'rgba(245,158,11,0.4)'
                  : 'rgba(148,163,184,0.15)',
              }}
            />
          );
        })}
      </div>

      {/* Question */}
      <div className="theme-panel mb-6 rounded-2xl p-6 sm:p-8">
        <span className="theme-muted font-mono text-[10px] font-medium uppercase tracking-[0.2em]">
          Question {String(currentIndex + 1).padStart(2, '0')}
        </span>
        <p className="theme-heading mt-3 text-base font-semibold leading-relaxed sm:text-lg">
          {current.question}
        </p>
      </div>

      {/* Options */}
      <div className="stagger grid gap-2.5">
        {current.options.map((option, i) => {
          const isSelected = selectedOption === option;
          const c = OPTION_COLORS[i];
          return (
            <button key={i}
              onClick={() => selectOption(option)}
              className="btn-base theme-card flex items-center gap-4 rounded-xl p-4 text-left"
              style={{
                background: isSelected ? c.bg : undefined,
                borderColor: isSelected ? c.active : undefined,
              }}
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold"
                style={{
                  background: isSelected ? c.active : 'rgba(99, 102, 241, 0.1)',
                  color: isSelected ? '#fff' : '#6366f1',
                }}>
                {LETTERS[i]}
              </span>
              <span className="theme-body text-sm font-medium">
                {option}
              </span>
            </button>
          );
        })}
      </div>

      {/* Nav */}
      <div className="mt-8 flex items-center justify-between">
        <button onClick={goPrev}
          disabled={currentIndex === 0}
          className="btn-base glass-pill flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium"
          style={{
            opacity: currentIndex === 0 ? 0.5 : 1,
            cursor: currentIndex === 0 ? 'not-allowed' : 'pointer',
          }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          Previous
        </button>

        {currentIndex < total - 1 ? (
          <button onClick={goNext}
            className="btn-base flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold text-white shadow-lg"
            style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
            Next
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        ) : (
          <button onClick={handleFinish}
            disabled={!allAnswered}
            className="btn-base rounded-xl px-6 py-2.5 text-sm font-bold text-white"
            style={{
              background: allAnswered ? 'linear-gradient(135deg, #10b981, #059669)' : 'rgba(148,163,184,0.3)',
              cursor: allAnswered ? 'pointer' : 'not-allowed',
            }}>
            Finish Quiz
          </button>
        )}
      </div>
    </div>
  );
});

export default Quiz;
