const Notification = require("../models/Notification");

const notifyNewSong = async (song) => {

  await Notification.create({
    message: `New song ${song.songName} added to the library`,
    songId: song._id
  });

};

module.exports = {
  notifyNewSong
};