import { memo } from 'react';

const ErrorMessage = memo(function ErrorMessage({ message, onRetry }) {
  return (
    <div className="mx-auto max-w-md animate-fade-in py-16">
      <div className="rounded-2xl p-8 text-center"
        style={{ background: '#0c1019', border: '1px solid rgba(248,113,113,0.1)' }}>
        {/* Icon */}
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl"
          style={{ background: 'rgba(248,113,113,0.06)', border: '1px solid rgba(248,113,113,0.1)' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style={{ color: '#f87171' }}>
            <path d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
              stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className="mb-2 text-base font-bold text-white">Something went wrong</h3>
        <p className="mb-6 font-mono text-xs leading-relaxed" style={{ color: '#64748b' }}>{message}</p>
        {onRetry && (
          <button onClick={onRetry}
            className="btn-base inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
            style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', boxShadow: '0 4px 16px rgba(99,102,241,0.25)' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="23 4 23 10 17 10" />
              <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
            </svg>
            Try Again
          </button>
        )}
      </div>
    </div>
  );
});

export default ErrorMessage;
