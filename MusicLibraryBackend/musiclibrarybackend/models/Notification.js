const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
{
  message: {
    type: String,
    required: true
  },
  songId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Song"
  }
},
{ timestamps: true }
);

module.exports = mongoose.model("Notification", notificationSchema);