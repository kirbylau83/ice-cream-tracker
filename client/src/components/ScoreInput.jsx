import React from 'react';

const CONE = '🍦';
const EMPTY_CONE = '🍦';

export default function ScoreInput({ label, value, onChange }) {
  return (
    <div className="score-input">
      <label className="score-label">{label}</label>
      <div className="score-cones">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            className={`cone-btn ${n <= value ? 'active' : 'inactive'}`}
            onClick={() => onChange(n)}
            aria-label={`${n} out of 5`}
          >
            {CONE}
          </button>
        ))}
        <span className="score-value">{value}/5</span>
      </div>
    </div>
  );
}
