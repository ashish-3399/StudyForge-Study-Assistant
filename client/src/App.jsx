import Home from './pages/Home';

export default function App() {
  return (
    <div className="relative flex min-h-screen flex-col font-sans">
      {/* Subtle grid */}
      <div
        className="pointer-events-none fixed inset-0 opacity-100"
        style={{
          backgroundImage: `var(--bg-grid)`,
          backgroundSize: '32px 32px',
        }}
      />
      <div className="relative z-10 flex min-h-screen flex-col">
        <Home />
      </div>
    </div>
  );
}
