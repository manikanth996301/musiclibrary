const songService = require("../services/songService");
const SongDTO = require("../dtos/SongDTO");
const notificationService = require("../services/notificationService");


const createSong = async (req, res) => {
  try {

    if (req.file) {
      req.body.songUrl = `/uploads/${req.file.filename}`;
    }

    const song = await songService.createSong(req.body);

    notificationService.notifyNewSong(song);

    const songDTO = new SongDTO(song);

    res.status(201).json(songDTO);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getAllSongs = async (req, res) => {
  try {
     console.log("ROLE:", req.user.role);
    const songs = await songService.getAllSongs(req.user.role);
    const songsDTO = songs.map(song => new SongDTO(song));
    res.json(songsDTO);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getSongById = async (req, res) => {
  try {
    const song = await songService.getSongById(req.params.id);
    const songDTO = new SongDTO(song);
    res.json(songDTO);
  } catch (error) {
    res.status(404).json({ message: "Song not found" });
  }
};

const updateSong = async (req, res) => {
  try {
    const song = await songService.updateSong(req.params.id, req.body);
    const songDTO = new SongDTO(song);
    res.json(songDTO);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteSong = async (req, res) => {
  try {
    await songService.deleteSong(req.params.id);
    res.json({ message: "Song deleted" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const searchSongs = async (req, res) => {
  try {
    const songs = await songService.searchSongs(req.query);
    const songsDTO = songs.map(song => new SongDTO(song));
    res.json(songsDTO);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const toggleVisibility = async (req, res) => {
  try {
    const song = await songService.toggleSongVisibility(
      req.params.id,
      req.body.isVisible
    );

    const songDTO = new SongDTO(song);

    res.json(songDTO);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
module.exports = {
  createSong,
  getAllSongs,
  getSongById,
  updateSong,
  deleteSong,
  searchSongs,
  toggleVisibility
};