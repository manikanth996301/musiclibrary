const playlistService = require("../services/playlistService");
const PlaylistDTO = require("../dtos/PlayListDTO");

const createPlaylist = async (req, res) => {
  try {
    const playlist = await playlistService.createPlaylist(req.body, req.user._id);
    const playlistDTO = new PlaylistDTO(playlist);
    res.status(201).json(playlistDTO);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getUserPlaylists = async (req, res) => {
  try {
    const playlists = await playlistService.getUserPlaylists(req.user._id);
    const playlistsDTO = playlists.map(p => new PlaylistDTO(p));
    res.json(playlistsDTO);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updatePlaylist = async (req, res) => {
  try {
    const playlist = await playlistService.updatePlaylist(req.params.id, req.body);
    const playlistDTO = new PlaylistDTO(playlist);
    res.json(playlistDTO);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deletePlaylist = async (req, res) => {
  try {
    await playlistService.deletePlaylist(req.params.id);
    res.json({ message: "Playlist deleted" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const addSongToPlaylist = async (req, res) => {
  try {
    const playlist = await playlistService.addSongToPlaylist(req.params.id, req.body.songId);
    const playlistDTO = new PlaylistDTO(playlist);
    res.json(playlistDTO);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const removeSongFromPlaylist = async (req, res) => {
  try {
    const playlist = await playlistService.removeSongFromPlaylist(req.params.id, req.body.songId);
    const playlistDTO = new PlaylistDTO(playlist);
    res.json(playlistDTO);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
const getPlaylistById = async (req, res) => {
  try {
    const playlist = await playlistService.getPlaylistById(req.params.id);
    const playlistDTO = new PlaylistDTO(playlist);
    res.json(playlistDTO);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};
module.exports = {
  createPlaylist,
  getUserPlaylists,
  updatePlaylist,
  deletePlaylist,
  addSongToPlaylist,
  removeSongFromPlaylist,
  getPlaylistById
};