const Playlist = require("../models/Playlist");

const createPlaylist = async (data, userId) => {
  const playlist = await Playlist.create({
    playlistName: data.playlistName,
    userId: userId,
    songs: []
  });

  return playlist;
};

const getUserPlaylists = async (userId) => {
  const playlists = await Playlist.find({ userId }).populate("songs");
  return playlists;
};

const getPlaylistById = async (id) => {
  const playlist = await Playlist.findById(id).populate("songs");
  return playlist;
};

const updatePlaylist = async (playlistId, data) => {
  const playlist = await Playlist.findByIdAndUpdate(
    playlistId,
    { playlistName: data.playlistName },
    { new: true }
  );

  return playlist;
};

const deletePlaylist = async (playlistId) => {
  await Playlist.findByIdAndDelete(playlistId);
};

const addSongToPlaylist = async (playlistId, songId) => {

  const playlist = await Playlist.findById(playlistId);

  if (!playlist) {
    throw new Error("Playlist not found");
  }
if (!playlist.songs.includes(songId)) {
    playlist.songs.push(songId);
    await playlist.save();
  }

  return await Playlist.findById(playlistId).populate("songs");
};

const removeSongFromPlaylist = async (playlistId, songId) => {

  await Playlist.findByIdAndUpdate(
    playlistId,
    { $pull: { songs: songId } }
  );

  return await Playlist.findById(playlistId).populate("songs");
};

module.exports = {
  createPlaylist,
  getUserPlaylists,
  getPlaylistById,
  updatePlaylist,
  deletePlaylist,
  addSongToPlaylist,
  removeSongFromPlaylist
};