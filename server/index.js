const express = require('express');
const cors = require('cors');
const db = require('./database');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get('/api/reviews', (req, res) => {
  const reviews = db.getAll();
  res.json(reviews);
});

app.post('/api/reviews', (req, res) => {
  const { shop_name, flavor, date_tasted, score_flavor, score_quantity, score_creativity, score_friendliness, score_cost } = req.body;

  if (!shop_name || !flavor || !date_tasted) {
    return res.status(400).json({ error: 'Shop name, flavor, and date are required.' });
  }

  const scores = [score_flavor, score_quantity, score_creativity, score_friendliness, score_cost];
  if (scores.some(s => !Number.isInteger(s) || s < 1 || s > 5)) {
    return res.status(400).json({ error: 'All scores must be integers between 1 and 5.' });
  }

  const result = db.create({ shop_name, flavor, date_tasted, score_flavor, score_quantity, score_creativity, score_friendliness, score_cost });
  res.status(201).json({ id: result.lastInsertRowid });
});

app.delete('/api/reviews/:id', (req, res) => {
  const id = Number(req.params.id);
  const result = db.remove(id);
  if (result.changes === 0) {
    return res.status(404).json({ error: 'Review not found.' });
  }
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Ice Cream Tracker API running on http://localhost:${PORT}`);
});
