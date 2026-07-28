import { memo } from 'react';

const Loader = memo(function Loader() {
  return (
    <div className="flex flex-col items-center justify-center gap-8 py-24 animate-fade-in">
      {/* Orbit spinner */}
      <div className="relative h-16 w-16">
        <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ background: '#818cf8', boxShadow: '0 0 16px rgba(129,140,248,0.5)' }} />
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2"
            style={{
              animation: `orbit ${1.6 + i * 0.4}s linear infinite`,
              animationDelay: `${i * -0.5}s`,
            }}
          >
            <div className="h-2 w-2 rounded-full" style={{
              background: ['#6366f1', '#a78bfa', '#c084fc'][i],
              boxShadow: `0 0 8px ${['rgba(99,102,241,0.5)', 'rgba(167,139,250,0.5)', 'rgba(192,132,252,0.5)'][i]}`,
            }} />
          </div>
        ))}
      </div>

      <div className="text-center">
        <p className="font-mono text-sm font-medium" style={{ color: '#a5b4fc' }}>
          Generating Study Material
        </p>
        {/* Loading bars */}
        <div className="mt-4 flex justify-center gap-1">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="h-1 w-6 rounded-full"
              style={{
                background: '#6366f1',
                animation: `pulse-bar 1.4s ease-in-out infinite`,
                animationDelay: `${i * 0.1}s`,
              }}
            />
          ))}
        </div>
        <p className="mt-3 text-xs" style={{ color: '#475569' }}>This may take a few seconds</p>
      </div>
    </div>
  );
});

export default Loader;
