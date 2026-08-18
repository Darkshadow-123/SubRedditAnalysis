import React from 'react';
import VibeCheckDashboard from './components/VibeCheckDashboard';

function App() {
  return (
    <div className="app-container">
      {/* Premium Header */}
      <header className="app-header">
        <h1 className="brand-title">The Subreddit Vibe Check</h1>
        <p className="brand-subtitle">Dashboard by Rishi Lalwani</p>
      </header>

      {/* Main Dashboard Widget */}
      <main>
        <VibeCheckDashboard />
      </main>

      {/* Premium Footer */}
      <footer className="app-footer">
        <p>
          Subreddit Vibe Check © 2026. Built with React, Vite, and Client-Side NLP Sentiment Analysis.
        </p>
        <p style={{ marginTop: '0.4rem', fontSize: '0.75rem' }}>
          Data is fetched in real-time. If Reddit rate-limits requests, the dashboard automatically falls back to offline high-fidelity demo data.
        </p>
      </footer>
    </div>
  );
}

export default App;
