const mongoose = require("mongoose");

const songSchema = new mongoose.Schema(
{
  songName: {
    type: String,
    required: true
  },
  artist: {
    type: String,
    required: true
  },
  musicDirector: {
    type: String,
    required: true
  },
  album: {
    type: String
  },
  releaseDate: {
    type: Date
  },
  songUrl: {
    type: String
  },
  movieName: {
    type: String
  },
  isVisible: {
    type: Boolean,
    default: true
  }
},
{ timestamps: true }
);

module.exports = mongoose.model("Song", songSchema);