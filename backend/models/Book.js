const mongoose = require('mongoose');

const BookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  genre: { type: String, default: 'Unknown' },   // NEW FIELD
  pages: { type: Number, default: 0 },            // NEW FIELD
}, { timestamps: true });

module.exports = mongoose.model('Book', BookSchema);
