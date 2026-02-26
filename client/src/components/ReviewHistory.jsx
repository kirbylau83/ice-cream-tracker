import React, { useEffect, useState } from 'react';
import { fetchReviews, deleteReview } from '../api';

const CATEGORIES = [
  { key: 'score_flavor', label: 'Flavor', emoji: '👅' },
  { key: 'score_quantity', label: 'Quantity', emoji: '🍨' },
  { key: 'score_creativity', label: 'Creativity', emoji: '🎨' },
  { key: 'score_friendliness', label: 'Friendliness', emoji: '😊' },
  { key: 'score_cost', label: 'Cost', emoji: '💰' },
];

function ScoreBadge({ score }) {
  const color =
    score >= 4.5 ? '#4caf50' :
    score >= 3.5 ? '#8bc34a' :
    score >= 2.5 ? '#ffc107' :
    score >= 1.5 ? '#ff9800' : '#f44336';

  return (
    <span className="score-badge" style={{ backgroundColor: color }}>
      {typeof score === 'number' && !Number.isInteger(score) ? score.toFixed(1) : score}
    </span>
  );
}

function ConeDisplay({ score }) {
  return (
    <span className="cone-display">
      {'🍦'.repeat(score)}
      {'  '.repeat(5 - score)}
    </span>
  );
}

export default function ReviewHistory({ refreshKey }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const data = await fetchReviews();
      setReviews(data);
    } catch {
      // silently fail
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [refreshKey]);

  const handleDelete = async (id) => {
    try {
      await deleteReview(id);
      load();
    } catch {
      // silently fail
    }
  };

  const avg = (r) => {
    const sum = CATEGORIES.reduce((acc, c) => acc + r[c.key], 0);
    return sum / CATEGORIES.length;
  };

  if (loading) {
    return <div className="loading">Loading your scoops... 🍦</div>;
  }

  if (reviews.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon">🍧</span>
        <h3>No reviews yet!</h3>
        <p>Go try some ice cream and come back to rate it!</p>
      </div>
    );
  }

  return (
    <div className="history">
      <div className="history-header">
        <span className="form-icon">📋</span>
        <h2>Your Ice Cream Journey</h2>
        <span className="review-count">{reviews.length} review{reviews.length !== 1 ? 's' : ''}</span>
      </div>

      <div className="review-cards">
        {reviews.map((r) => (
          <div key={r.id} className="review-card">
            <div className="card-top">
              <div className="card-info">
                <h3 className="shop-name">{r.shop_name}</h3>
                <p className="flavor-name">🍨 {r.flavor}</p>
                <p className="date-tasted">📅 {new Date(r.date_tasted).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
              </div>
              <div className="card-overall">
                <div className="overall-label">Overall</div>
                <ScoreBadge score={avg(r)} />
              </div>
            </div>

            <div className="card-scores">
              {CATEGORIES.map((c) => (
                <div key={c.key} className="card-score-row">
                  <span className="cat-emoji">{c.emoji}</span>
                  <span className="cat-label">{c.label}</span>
                  <ConeDisplay score={r[c.key]} />
                  <span className="cat-num">{r[c.key]}/5</span>
                </div>
              ))}
            </div>

            <button className="delete-btn" onClick={() => handleDelete(r.id)} title="Delete review">
              🗑️
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
