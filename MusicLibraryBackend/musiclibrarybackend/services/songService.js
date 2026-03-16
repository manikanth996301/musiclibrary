const Song = require("../models/Song");

const createSong = async (data) => {
  const song = await Song.create(data);
  return song;
};

// const getAllSongs = async (role) => {

//   if (role === "admin") {
//     return await Song.find(); 
//   }

//   return await Song.find({ isVisible: true }); 

// };
const getAllSongs = async (role) => {

  if (role === "admin") {
    return await Song.find()
      .populate("artist")
      .populate("album");
  }

  return await Song.find({ isVisible: true })
    .populate("artist")
    .populate("album");

};

const getSongById = async (id) => {
  const song = await Song.findById(id);
  return song;
};

const updateSong = async (id, data) => {
  const song = await Song.findByIdAndUpdate(id, data, { new: true });
  return song;
};

const deleteSong = async (id) => {
  await Song.findByIdAndDelete(id);
};

const searchSongs = async (query) => {
  const { artist, album, musicDirector } = query;

  let filter = {};

  if (artist) filter.artist = artist;
  if (album) filter.album = album;
  if (musicDirector) filter.musicDirector = musicDirector;

  const songs = await Song.find(filter);
  return songs;
};

const toggleSongVisibility = async (id, isVisible) => {
  const song = await Song.findByIdAndUpdate(
    id,
    { isVisible },
    { new: true }
  );

  return song;
};
module.exports = {
  createSong,
  getAllSongs,
  getSongById,
  updateSong,
  deleteSong,
  searchSongs,
  toggleSongVisibility
};