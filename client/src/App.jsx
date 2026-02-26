import React, { useState, useCallback } from 'react';
import ReviewForm from './components/ReviewForm';
import ReviewHistory from './components/ReviewHistory';

const TABS = [
  { id: 'add', label: '🍦 Add Review' },
  { id: 'history', label: '📋 History' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('add');
  const [refreshKey, setRefreshKey] = useState(0);

  const handleReviewAdded = useCallback(() => {
    setRefreshKey((k) => k + 1);
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <h1>
          <span className="logo-icon">🍦</span>
          Ice Cream Tracker
          <span className="logo-icon">🍧</span>
        </h1>
        <p className="tagline">Rate every scoop, remember every shop!</p>
      </header>

      <nav className="tabs">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <main className="content">
        {activeTab === 'add' && <ReviewForm onReviewAdded={handleReviewAdded} />}
        {activeTab === 'history' && <ReviewHistory refreshKey={refreshKey} />}
      </main>

      <footer className="app-footer">
        <p>Made with 🍨 and love</p>
      </footer>
    </div>
  );
}
