import { useMemo, memo } from 'react';

const QuizResult = memo(function QuizResult({ quiz, userAnswers, onRetryWrong, onRestart }) {
  const { score, total, percentage, wrongAnswers } = useMemo(() => {
    let correct = 0;
    const wrong = [];
    quiz.forEach((q, i) => {
      if (userAnswers[i] === q.correct) { correct++; }
      else { wrong.push({ index: i + 1, question: q.question, userAnswer: userAnswers[i] || 'Not answered', correctAnswer: q.correct }); }
    });
    return { score: correct, total: quiz.length, percentage: Math.round((correct / quiz.length) * 100), wrongAnswers: wrong };
  }, [quiz, userAnswers]);

  const theme = percentage >= 80
    ? { color: '#059669', label: 'Excellent!' }
    : percentage >= 50
      ? { color: '#d97706', label: 'Good effort!' }
      : { color: '#dc2626', label: 'Keep practicing!' };

  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="animate-slide-up">
      <h2 className="theme-heading mb-10 text-center text-2xl font-bold">Quiz Results</h2>

      {/* Score card */}
      <div className="theme-panel mx-auto mb-10 max-w-sm rounded-3xl p-8 text-center">
        {/* Ring */}
        <div className="mx-auto mb-6 h-32 w-32">
          <svg width="128" height="128" viewBox="0 0 128 128" className="-rotate-90">
            <circle cx="64" cy="64" r={radius} fill="none" stroke="rgba(148,163,184,0.15)" strokeWidth="6" />
            <circle cx="64" cy="64" r={radius} fill="none" stroke={theme.color} strokeWidth="6" strokeLinecap="round"
              strokeDasharray={circumference} strokeDashoffset={offset} className="score-ring" />
          </svg>
          <div className="relative -mt-[104px] flex h-[104px] flex-col items-center justify-center">
            <span className="font-mono text-3xl font-bold" style={{ color: theme.color }}>{percentage}%</span>
            <span className="theme-muted text-[10px] font-semibold uppercase tracking-[0.2em]">Score</span>
          </div>
        </div>

        <p className="mb-6 text-sm font-bold" style={{ color: theme.color }}>{theme.label}</p>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2">
          <div className="theme-card rounded-2xl p-3">
            <p className="theme-heading font-mono text-lg font-bold">{score}<span className="theme-muted">/{total}</span></p>
            <p className="theme-muted mt-1 text-[10px] uppercase tracking-[0.15em]">Total</p>
          </div>
          <div className="theme-card rounded-2xl p-3" style={{ background: 'rgba(16,185,129,0.08)' }}>
            <p className="font-mono text-lg font-bold text-emerald-600">{score}</p>
            <p className="theme-muted mt-1 text-[10px] uppercase tracking-[0.15em]">Correct</p>
          </div>
          <div className="theme-card rounded-2xl p-3" style={{ background: 'rgba(239,68,68,0.08)' }}>
            <p className="font-mono text-lg font-bold text-rose-600">{total - score}</p>
            <p className="theme-muted mt-1 text-[10px] uppercase tracking-[0.15em]">Wrong</p>
          </div>
        </div>
      </div>

      {/* Wrong answers */}
      {wrongAnswers.length > 0 && (
        <div className="mx-auto mb-10 max-w-2xl">
          <div className="mb-4 flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-rose-500 shadow-[0_0_6px_rgba(244,63,94,0.5)]" />
            <h3 className="theme-muted text-[11px] font-semibold uppercase tracking-[0.2em]">
              Review Wrong Answers
            </h3>
          </div>
          <div className="space-y-3">
            {wrongAnswers.map((item, i) => (
              <div key={i} className="theme-card rounded-2xl p-5">
                <div className="mb-3 flex items-start gap-3">
                  <span className="glass-pill flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-[10px] font-bold">
                    {String(item.index).padStart(2, '0')}
                  </span>
                  <p className="theme-heading text-sm font-semibold">{item.question}</p>
                </div>
                <div className="ml-9 flex flex-col gap-1.5">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="flex h-4 w-4 items-center justify-center rounded bg-rose-500/10">
                      <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="3" strokeLinecap="round">
                        <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </span>
                    <span className="theme-muted">Yours:</span>
                    <span className="font-medium text-rose-600">{item.userAnswer}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="flex h-4 w-4 items-center justify-center rounded bg-emerald-500/10">
                      <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="3" strokeLinecap="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    <span className="theme-muted">Correct:</span>
                    <span className="font-medium text-emerald-600">{item.correctAnswer}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {wrongAnswers.length > 0 && (
          <button onClick={onRetryWrong}
            className="btn-base flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-bold text-white shadow-lg"
            style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="23 4 23 10 17 10" /><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
            </svg>
            Retry Wrong ({wrongAnswers.length})
          </button>
        )}
        <button onClick={onRestart}
          className="btn-base glass-pill theme-body rounded-xl px-6 py-2.5 text-sm font-medium">
          Restart Quiz
        </button>
      </div>
    </div>
  );
});

export default QuizResult;
