import { useState, memo } from 'react';

const POPULAR_TOPICS = [
  'Operating Systems',
  'DBMS Normalization',
  'Java Collections',
  'Data Structures & Algorithms',
  'System Design Principles',
];

const Navbar = memo(function Navbar({ theme = 'dark', onToggleTheme, onSelectTopic }) {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <header className="sticky top-4 z-50 mx-auto w-[calc(100%-2rem)] max-w-4xl px-2">
      <div className="theme-panel group relative flex items-center justify-between rounded-full px-5 py-3 sm:px-7 sm:py-3.5">
        
        {/* Brand / Logo */}
        <div className="flex items-center gap-3">
          <div
            className="flex h-9.5 w-9.5 items-center justify-center rounded-full shadow-lg transition-transform duration-300 group-hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
              boxShadow: '0 0 20px rgba(99, 102, 241, 0.45)',
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-white">
              <path d="M12 2L2 7l10 5 10-5-10-5z" fill="currentColor" opacity="0.8" />
              <path d="M2 17l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <div className="flex flex-col">
            <span className="theme-heading text-base font-bold tracking-tight">
              StudyForge
            </span>
            <span className="theme-muted text-[10px] font-mono">
              AI Study Assistant
            </span>
          </div>
        </div>

        {/* Right Options & Theme Toggle */}
        <div className="flex items-center gap-2.5">
          {/* Quick Topics Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="btn-base glass-pill theme-body flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold"
            >
              <span>Explore Topics</span>
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`transition-transform duration-200 ${showDropdown ? 'rotate-180' : ''}`}
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            {/* Dropdown Menu */}
            {showDropdown && (
              <div className="theme-panel absolute right-0 top-full z-50 mt-2.5 w-60 rounded-2xl p-2 animate-fade-in">
                <div className="theme-muted px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider">
                  Popular Topics
                </div>
                {POPULAR_TOPICS.map((topic) => (
                  <button
                    key={topic}
                    onClick={() => {
                      if (onSelectTopic) onSelectTopic(topic);
                      setShowDropdown(false);
                    }}
                    className={`w-full rounded-xl px-3 py-2 text-left text-xs font-medium transition-colors ${
                      theme === 'light'
                        ? 'text-slate-700 hover:bg-indigo-50 hover:text-indigo-600'
                        : 'text-slate-300 hover:bg-indigo-500/20 hover:text-white'
                    }`}
                  >
                    {topic}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Theme Toggle Button */}
          <button
            onClick={onToggleTheme}
            aria-label="Toggle Theme"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
            className="btn-base glass-pill flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300"
          >
            {theme === 'dark' ? (
              /* Sun Icon */
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-400">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            ) : (
              /* Moon Icon */
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-600">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </header>
  );
});

export default Navbar;
