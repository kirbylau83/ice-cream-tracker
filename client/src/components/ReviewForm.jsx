import React, { useState } from 'react';
import ScoreInput from './ScoreInput';
import { createReview } from '../api';

const today = () => new Date().toISOString().split('T')[0];

const INITIAL = {
  shop_name: '',
  flavor: '',
  date_tasted: today(),
  score_flavor: 3,
  score_quantity: 3,
  score_creativity: 3,
  score_friendliness: 3,
  score_cost: 3,
};

export default function ReviewForm({ onReviewAdded }) {
  const [form, setForm] = useState(INITIAL);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState(null);

  const set = (field) => (valOrEvent) => {
    const value = typeof valOrEvent === 'object' ? valOrEvent.target.value : valOrEvent;
    setForm((f) => ({ ...f, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage(null);
    try {
      await createReview(form);
      setMessage({ type: 'success', text: 'Review added! Enjoy the scoops!' });
      setForm(INITIAL);
      onReviewAdded();
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="review-form" onSubmit={handleSubmit}>
      <div className="form-header">
        <span className="form-icon">🍨</span>
        <h2>Rate a Scoop!</h2>
      </div>

      {message && (
        <div className={`message ${message.type}`}>
          {message.type === 'success' ? '🎉 ' : '😢 '}
          {message.text}
        </div>
      )}

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="shop_name">Shop Name</label>
          <input
            id="shop_name"
            type="text"
            placeholder="e.g. Scoops Ahoy"
            value={form.shop_name}
            onChange={set('shop_name')}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="flavor">Flavor Tasted</label>
          <input
            id="flavor"
            type="text"
            placeholder="e.g. Mint Chocolate Chip"
            value={form.flavor}
            onChange={set('flavor')}
            required
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="date_tasted">Date Tasted</label>
        <input
          id="date_tasted"
          type="date"
          value={form.date_tasted}
          onChange={set('date_tasted')}
          required
        />
      </div>

      <div className="scores-section">
        <h3>How was it? Rate each category!</h3>
        <ScoreInput label="Flavor" value={form.score_flavor} onChange={set('score_flavor')} />
        <ScoreInput label="Quantity" value={form.score_quantity} onChange={set('score_quantity')} />
        <ScoreInput label="Creativity" value={form.score_creativity} onChange={set('score_creativity')} />
        <ScoreInput label="Friendliness" value={form.score_friendliness} onChange={set('score_friendliness')} />
        <ScoreInput label="Cost (Value)" value={form.score_cost} onChange={set('score_cost')} />
      </div>

      <button type="submit" className="submit-btn" disabled={submitting}>
        {submitting ? 'Saving...' : '🍦 Add Review'}
      </button>
    </form>
  );
}
