import { memo } from 'react';

const ErrorMessage = memo(function ErrorMessage({ message, onRetry }) {
  return (
    <div className="mx-auto max-w-md py-12 animate-fade-in">
      <div className="theme-panel rounded-2xl p-6 text-center border-red-500/20">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10 text-red-500">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>
        <h3 className="theme-heading mb-2 text-base font-bold">Generation Failed</h3>
        <p className="theme-muted mb-5 font-mono text-xs leading-relaxed">{message}</p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="btn-base rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-5 py-2 text-xs font-bold text-white shadow-lg"
          >
            Try Again
          </button>
        )}
      </div>
    </div>
  );
});

export default ErrorMessage;
