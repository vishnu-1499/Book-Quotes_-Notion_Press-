const mongoose = require("mongoose");

const data = new mongoose.Schema({
  text: { type: String, required: true },
  author: { type: String, default: "Unknown Author" },
  books: { type: String, default: "Unknown Book" },
  likes: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Books", data);