const validateSong = (req, res, next) => {
  const { songName, artist, musicDirector } = req.body;

  if (!songName || !artist || !musicDirector) {
    return res.status(400).json({
      message: "songName, artist, and musicDirector are required"
    });
  }

  next();
};

module.exports = validateSong;