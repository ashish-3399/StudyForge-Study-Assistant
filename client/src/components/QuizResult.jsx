import { useMemo, memo } from 'react';
import { getOptionDetails, isAnswerCorrect } from '../utils/quizHelper';

const QuizResult = memo(function QuizResult({ quiz, userAnswers, onRetryWrong, onRestart }) {
  const { score, total, percentage, wrongAnswers } = useMemo(() => {
    let correct = 0;
    const wrong = [];
    quiz.forEach((q, i) => {
      const userOpt = getOptionDetails(q, userAnswers[i]);
      const correctOpt = getOptionDetails(q, q.correct);
      const isCorrect = isAnswerCorrect(q, userAnswers[i]);

      if (isCorrect) {
        correct++;
      } else {
        wrong.push({
          index: i + 1,
          question: q.question,
          userAnswer: userOpt.full || 'Not answered',
          correctAnswer: correctOpt.full,
        });
      }
    });
    return { score: correct, total: quiz.length, percentage: Math.round((correct / quiz.length) * 100), wrongAnswers: wrong };
  }, [quiz, userAnswers]);

  const themeColor = percentage >= 80 ? '#059669' : percentage >= 50 ? '#d97706' : '#dc2626';

  return (
    <div className="animate-slide-up">
      <h2 className="theme-heading mb-8 text-center text-2xl font-bold">Quiz Results</h2>
      <div className="theme-panel mx-auto mb-8 max-w-sm rounded-3xl p-8 text-center">
        <div className="mx-auto mb-4 flex h-24 w-24 flex-col items-center justify-center rounded-full border-4" style={{ borderColor: themeColor }}>
          <span className="font-mono text-2xl font-bold" style={{ color: themeColor }}>{percentage}%</span>
        </div>
        <p className="theme-heading text-lg font-bold">{score} / {total} Correct</p>
      </div>

      {wrongAnswers.length > 0 && (
        <div className="mx-auto mb-8 max-w-2xl space-y-3">
          <h3 className="theme-muted font-mono text-xs uppercase tracking-wider">Review Mistakes ({wrongAnswers.length})</h3>
          {wrongAnswers.map((item, i) => (
            <div key={i} className="theme-card rounded-2xl p-4 text-xs">
              <p className="theme-heading font-semibold mb-2">{item.index}. {item.question}</p>
              <p className="text-red-500 font-medium">Your answer: {item.userAnswer}</p>
              <p className="text-emerald-500 font-medium">Correct answer: {item.correctAnswer}</p>
            </div>
          ))}
        </div>
      )}

      <div className="flex justify-center gap-3">
        {wrongAnswers.length > 0 && (
          <button onClick={onRetryWrong} className="btn-base rounded-xl bg-amber-500 px-6 py-2.5 text-xs font-bold text-white shadow-md">Retry Wrong</button>
        )}
        <button onClick={onRestart} className="btn-base glass-pill rounded-xl px-6 py-2.5 text-xs font-bold">Restart Quiz</button>
      </div>
    </div>
  );
});

export default QuizResult;
