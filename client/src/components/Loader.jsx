import { memo } from 'react';

const Loader = memo(function Loader() {
  return (
    <div className="flex flex-col items-center justify-center gap-8 py-20 animate-fade-in">
      <div className="relative h-16 w-16">
        <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500 shadow-lg" />
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2"
            style={{
              animation: `orbit ${1.6 + i * 0.4}s linear infinite`,
              animationDelay: `${i * -0.5}s`,
            }}
          >
            <div className="h-2.5 w-2.5 rounded-full bg-purple-400 shadow-md" />
          </div>
        ))}
      </div>
      <div className="text-center">
        <p className="font-mono text-sm font-semibold text-indigo-400">Generating Study Material...</p>
        <p className="theme-muted mt-2 text-xs">Curating flashcards and quiz questions</p>
      </div>
    </div>
  );
});

export default Loader;
