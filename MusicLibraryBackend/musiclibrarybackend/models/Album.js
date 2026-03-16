const mongoose = require("mongoose");

const albumSchema = new mongoose.Schema({
  albumName: {
    type: String,
    required: true
  },
  coverPage: String,
  director: String,
  releaseDate: Date
});

module.exports = mongoose.model("Album", albumSchema);