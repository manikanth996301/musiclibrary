const validatePlaylist = (req, res, next) => {
  const { playlistName } = req.body;

  if (!playlistName) {
    return res.status(400).json({ message: "Playlist name is required" });
  }

  next();
};

module.exports = validatePlaylist;