import { useState, useCallback, useMemo, useEffect } from 'react';
import useStudyMaterial from '../hooks/useStudyMaterial';
import Navbar from '../components/Navbar';
import TopicForm from '../components/TopicForm';
import Flashcards from '../components/Flashcards';
import Quiz from '../components/Quiz';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

const TABS = [
  { id: 'flashcards', label: 'Flashcards', icon: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="16" y1="2" x2="16" y2="6" />
    </svg>
  )},
  { id: 'quiz', label: 'Quiz', icon: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3" /><circle cx="12" cy="17" r="0.5" fill="currentColor" />
    </svg>
  )},
];

export default function Home() {
  const { data, loading, error, generate, clearError, reset } = useStudyMaterial();
  const [activeTab, setActiveTab] = useState('flashcards');
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');

  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleGenerate = useCallback((topic, difficulty, cards) => {
    setActiveTab('flashcards');
    generate(topic, difficulty, cards);
  }, [generate]);

  const handleSelectTopic = useCallback((topic) => {
    setActiveTab('flashcards');
    generate(topic, 'Medium', 10);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [generate]);

  const handleReset = useCallback(() => {
    reset();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [reset]);

  const handleRetry = useCallback(() => clearError(), [clearError]);

  const hasData = useMemo(
    () => data && data.flashcards?.length > 0 && data.quiz?.length > 0,
    [data]
  );

  return (
    <div className={`flex flex-col min-h-screen ${theme}`}>
      {/* Dynamic Island Floating Navbar with Theme Toggle */}
      <Navbar theme={theme} onToggleTheme={toggleTheme} onSelectTopic={handleSelectTopic} onReset={handleReset} />

      <main className="flex-1">
        {/* ── Hero ── */}
        <section className="relative overflow-hidden pb-12 pt-10 sm:pb-16 sm:pt-14">
          {/* Ambient Radial Glass Glows */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-40 left-1/2 h-[550px] w-[750px] -translate-x-1/2 rounded-full"
              style={{ background: 'radial-gradient(ellipse, rgba(99,102,241,0.12) 0%, rgba(168,85,247,0.04) 50%, transparent 70%)' }} />
            <div className="absolute top-10 left-[15%] h-[320px] w-[320px] rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)' }} />
            <div className="absolute top-20 right-[15%] h-[280px] w-[280px] rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(52,211,153,0.06) 0%, transparent 70%)' }} />
          </div>

          <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
            {/* Badge Pill */}
            <div className="mb-6 flex justify-center">
              <div className="glass-pill flex items-center gap-2 rounded-full px-4 py-1.5 shadow-lg">
                <div className="h-1.5 w-1.5 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.8)]" />
                <span className="font-mono text-[11px] font-medium tracking-wider text-indigo-300">
                  AI-POWERED STUDY FORGE
                </span>
              </div>
            </div>

            {/* Headline */}
            <div className="mb-10 text-center">
              <h1 className={`mb-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-[3.5rem] lg:leading-tight ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
                Study Smarter,{' '}
                <span className="relative inline-block">
                  Not Harder
                  <svg className="absolute -bottom-1.5 left-0 w-full" height="6" viewBox="0 0 200 6" fill="none" preserveAspectRatio="none">
                    <path d="M0 3C30 1 70 5 100 3C130 1 170 5 200 3" stroke="url(#ug)" strokeWidth="2.5" strokeLinecap="round" />
                    <defs>
                      <linearGradient id="ug" x1="0" y1="0" x2="200" y2="0">
                        <stop offset="0%" stopColor="#6366f1" />
                        <stop offset="50%" stopColor="#8b5cf6" />
                        <stop offset="100%" stopColor="#a855f7" />
                      </linearGradient>
                    </defs>
                  </svg>
                </span>
              </h1>
              <p className={`mx-auto max-w-lg text-sm leading-relaxed sm:text-base ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>
                Enter any topic to instantly forge interactive flashcards and quizzes
                structured specifically for deep retention.
              </p>
            </div>

            {/* Form */}
            <TopicForm onGenerate={handleGenerate} loading={loading} />

            {/* Feature Pills */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {[
                { label: 'Structured JSON AI', icon: '✦' },
                { label: 'Interactive Flip & Quiz', icon: '⚡' },
                { label: 'Any Subject Matter', icon: '∞' },
              ].map((f) => (
                <div key={f.label} className="glass-pill flex items-center gap-2 rounded-full px-4 py-1.5">
                  <span className="text-[10px] text-indigo-400">{f.icon}</span>
                  <span className={`text-[11px] font-medium ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>{f.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Content ── */}
        <section className="mx-auto max-w-4xl px-5 pb-24 sm:px-8">
          {loading && <Loader />}

          {!loading && error && <ErrorMessage message={error} onRetry={handleRetry} />}

          {!loading && !error && !hasData && (
            <div className="py-20 text-center animate-fade-in">
              <div className="glass-card mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl animate-float">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-slate-500">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" fill="currentColor" opacity="0.4" />
                  <path d="M2 17l10 5 10-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M2 12l10 5 10-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <p className={`text-sm font-medium ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>No study material generated yet.</p>
              <p className={`mt-1 text-xs ${theme === 'light' ? 'text-slate-500' : 'text-slate-500'}`}>Enter a topic above or pick one from Explore Topics.</p>
            </div>
          )}

          {!loading && !error && hasData && (
            <div className="animate-slide-up">
              {/* Glass Tab Bar */}
              <div className="mb-10 flex justify-center">
                <div
                  className="inline-flex rounded-2xl p-1.5 shadow-2xl"
                  style={{
                    background: theme === 'light' ? 'rgba(255, 255, 255, 0.85)' : 'rgba(12, 16, 25, 0.75)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    border: theme === 'light' ? '1px solid rgba(15, 23, 42, 0.1)' : '1px solid rgba(255, 255, 255, 0.1)',
                  }}
                >
                  {TABS.map((tab) => {
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className="btn-base flex items-center gap-2.5 rounded-xl px-7 py-2.5 text-sm font-bold transition-all duration-300"
                        style={{
                          background: isActive
                            ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.25) 0%, rgba(168, 85, 247, 0.25) 100%)'
                            : 'transparent',
                          color: isActive ? (theme === 'light' ? '#0f172a' : '#ffffff') : '#64748b',
                          border: isActive ? '1px solid rgba(129, 140, 248, 0.4)' : '1px solid transparent',
                          boxShadow: isActive ? '0 4px 20px rgba(99, 102, 241, 0.25)' : 'none',
                        }}
                      >
                        <span style={{ color: isActive ? '#818cf8' : '#475569' }}>{tab.icon}</span>
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {activeTab === 'flashcards' && <Flashcards flashcards={data.flashcards} />}
              {activeTab === 'quiz' && <Quiz quiz={data.quiz} />}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
