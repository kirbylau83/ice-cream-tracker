const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, 'icecream.db'));

db.pragma('journal_mode = WAL');

db.exec(`
  CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    shop_name TEXT NOT NULL,
    flavor TEXT NOT NULL,
    date_tasted TEXT NOT NULL,
    score_flavor INTEGER NOT NULL CHECK(score_flavor BETWEEN 1 AND 5),
    score_quantity INTEGER NOT NULL CHECK(score_quantity BETWEEN 1 AND 5),
    score_creativity INTEGER NOT NULL CHECK(score_creativity BETWEEN 1 AND 5),
    score_friendliness INTEGER NOT NULL CHECK(score_friendliness BETWEEN 1 AND 5),
    score_cost INTEGER NOT NULL CHECK(score_cost BETWEEN 1 AND 5),
    created_at TEXT DEFAULT (datetime('now'))
  )
`);

const getAllReviews = db.prepare(`
  SELECT * FROM reviews ORDER BY date_tasted DESC, created_at DESC
`);

const insertReview = db.prepare(`
  INSERT INTO reviews (shop_name, flavor, date_tasted, score_flavor, score_quantity, score_creativity, score_friendliness, score_cost)
  VALUES (@shop_name, @flavor, @date_tasted, @score_flavor, @score_quantity, @score_creativity, @score_friendliness, @score_cost)
`);

const deleteReview = db.prepare(`DELETE FROM reviews WHERE id = ?`);

module.exports = {
  getAll: () => getAllReviews.all(),
  create: (review) => insertReview.run(review),
  remove: (id) => deleteReview.run(id),
};
