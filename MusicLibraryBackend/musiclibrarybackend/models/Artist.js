const mongoose = require("mongoose");
const artistSchema = new mongoose.Schema({
  artistName: String,
  image: String
});
module.exports = mongoose.model("Artist", artistSchema);