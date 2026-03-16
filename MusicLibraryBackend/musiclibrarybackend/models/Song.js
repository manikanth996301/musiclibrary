const mongoose = require("mongoose");

const songSchema = new mongoose.Schema(
{
  songName: {
    type: String,
    required: true
  },
  artist: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "Artist",
  required: true
},

  musicDirector: {
    type: String,
    required: false
  },
  album: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "Album"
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