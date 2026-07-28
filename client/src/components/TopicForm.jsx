import { useState, useCallback, memo } from 'react';

const DIFFICULTIES = [
  { value: 'Easy', label: 'Easy', desc: 'Fundamentals', color: '#059669', glow: 'rgba(52, 211, 153, 0.15)' },
  { value: 'Medium', label: 'Medium', desc: 'Intermediate', color: '#d97706', glow: 'rgba(251, 191, 36, 0.15)' },
  { value: 'Hard', label: 'Hard', desc: 'Advanced', color: '#dc2626', glow: 'rgba(248, 113, 113, 0.15)' },
];

const CARD_OPTIONS = [5, 10, 15, 20];

const TopicForm = memo(function TopicForm({ onGenerate, loading }) {
  const [topic, setTopic] = useState('');
  const [difficulty, setDifficulty] = useState('Medium');
  const [cards, setCards] = useState(10);

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      const trimmed = topic.trim();
      if (!trimmed || loading) return;
      onGenerate(trimmed, difficulty, cards);
    },
    [topic, difficulty, cards, loading, onGenerate]
  );

  const isDisabled = loading || topic.trim().length === 0;

  return (
    <form onSubmit={handleSubmit} className="mx-auto w-full max-w-2xl">
      {/* Glass Container */}
      <div className="theme-panel rounded-3xl p-6 sm:p-8">
        
        {/* Topic Input */}
        <div className="mb-6">
          <div className="mb-2.5 flex items-center justify-between">
            <label htmlFor="topic" className="theme-muted text-[11px] font-semibold uppercase tracking-[0.2em]">
              Study Topic
            </label>
            <span className="theme-muted font-mono text-[10px]">
              {topic.length}/200
            </span>
          </div>
          
          <div className="relative">
            <textarea
              id="topic"
              rows={3}
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Operating Systems, DBMS Normalization, Java Collections..."
              maxLength={200}
              className="theme-input w-full resize-none rounded-2xl px-4 py-3.5 text-sm font-sans placeholder-slate-400 outline-none"
            />
            {/* Glowing Accent Indicator */}
            {topic.length > 0 && (
              <div className="absolute right-3.5 top-3.5 h-2 w-2 rounded-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.8)]" />
            )}
          </div>
        </div>

        {/* Difficulty Selector */}
        <div className="mb-6">
          <label className="theme-muted mb-3 block text-[11px] font-semibold uppercase tracking-[0.2em]">
            Difficulty Level
          </label>
          <div className="grid grid-cols-3 gap-3">
            {DIFFICULTIES.map((d) => {
              const isActive = difficulty === d.value;
              return (
                <button
                  key={d.value}
                  type="button"
                  onClick={() => setDifficulty(d.value)}
                  className="btn-base theme-card rounded-2xl p-3 text-center transition-all duration-300"
                  style={{
                    background: isActive ? d.glow : undefined,
                    borderColor: isActive ? d.color : undefined,
                    boxShadow: isActive ? `0 0 16px ${d.glow}` : undefined,
                  }}
                >
                  <span className="block text-sm font-bold" style={{ color: isActive ? d.color : undefined }}>
                    {d.label}
                  </span>
                  <span className="theme-muted mt-0.5 block text-[10px] font-medium">
                    {d.desc}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Card Count Selector */}
        <div className="mb-8">
          <label className="theme-muted mb-3 block text-[11px] font-semibold uppercase tracking-[0.2em]">
            Number of Cards
          </label>
          <div className="flex gap-3">
            {CARD_OPTIONS.map((n) => {
              const isActive = cards === n;
              return (
                <button
                  key={n}
                  type="button"
                  onClick={() => setCards(n)}
                  className="btn-base theme-card flex-1 rounded-2xl py-2.5 font-mono text-sm font-bold transition-all duration-300"
                  style={{
                    background: isActive ? 'rgba(99, 102, 241, 0.18)' : undefined,
                    borderColor: isActive ? '#6366f1' : undefined,
                    color: isActive ? '#6366f1' : undefined,
                  }}
                >
                  {n}
                </button>
              );
            })}
          </div>
        </div>

        {/* Generate Button */}
        <button
          type="submit"
          disabled={isDisabled}
          className="btn-base group relative w-full overflow-hidden rounded-2xl py-4 text-sm font-bold tracking-wide text-white transition-all duration-300"
          style={{
            background: isDisabled
              ? 'rgba(148, 163, 184, 0.3)'
              : 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%)',
            color: isDisabled ? '#64748b' : '#ffffff',
            boxShadow: isDisabled ? 'none' : '0 10px 30px rgba(99, 102, 241, 0.35)',
            border: isDisabled ? '1px solid rgba(148,163,184,0.1)' : '1px solid rgba(255,255,255,0.2)',
            cursor: isDisabled ? 'not-allowed' : 'pointer',
          }}
        >
          {/* Shimmer on Hover */}
          {!isDisabled && !loading && (
            <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <div
                className="h-full w-full"
                style={{
                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
                  animation: 'shimmer 2s infinite',
                }}
              />
            </div>
          )}

          <span className="relative z-10 flex items-center justify-center gap-2">
            {loading ? (
              <>
                <span
                  className="h-4 w-4 animate-spin rounded-full"
                  style={{ border: '2px solid rgba(255,255,255,0.2)', borderTopColor: '#fff' }}
                />
                <span>Generating Study Material...</span>
              </>
            ) : (
              <>
                <span>Generate Study Material</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform group-hover:translate-x-1"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </>
            )}
          </span>
        </button>

      </div>
    </form>
  );
});

export default TopicForm;
