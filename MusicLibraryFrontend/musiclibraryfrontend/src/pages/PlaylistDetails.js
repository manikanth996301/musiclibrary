
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import addsongs from "../assets/addsongs.jpg";

function PlaylistDetails({ setCurrentSong }) {

  const { id } = useParams();

  const [playlist, setPlaylist] = useState(null);
  const [songs, setSongs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [repeat, setRepeat] = useState(false);

  useEffect(() => {
    fetchPlaylist();
    fetchSongs();
  }, []);

  const fetchPlaylist = async () => {
    try {

      const token = localStorage.getItem("token");

      const res = await axios.get(
        `http://localhost:5000/api/playlists/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Cache-Control": "no-cache"
          }
        }
      );

      setPlaylist(res.data);

    } catch (error) {
      console.error("Error loading playlist");
    }
  };

  const fetchSongs = async () => {
    try {

      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/songs",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setSongs(res.data);

    } catch (error) {
      console.error("Error fetching songs");
    }
  };

  const addSong = async (songId) => {
    try {

      const token = localStorage.getItem("token");

      await axios.post(
        `http://localhost:5000/api/playlists/${id}/add-song`,
        { songId: songId },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      fetchPlaylist();

    } catch (error) {
      console.error("Error adding song");
    }
  };

  const removeSong = async (songId) => {
    try {

      const token = localStorage.getItem("token");

      await axios.post(
        `http://localhost:5000/api/playlists/${id}/remove-song`,
        { songId: songId },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      fetchPlaylist();

    } catch (error) {
      console.error("Error removing song");
    }
  };

  const shufflePlaylist = () => {
    const shuffled = [...playlist.songs].sort(() => Math.random() - 0.5);
    setPlaylist({ ...playlist, songs: shuffled });
  };

  const toggleRepeat = () => {
    setRepeat(!repeat);
  };

  if (!playlist) {
    return <div className="container mt-5">Loading...</div>;
  }

  return (

    <div
      style={{
        minHeight: "100vh",
        backgroundImage: `url(${addsongs})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed"
      }}
    >

      <div
        style={{
          background: "rgba(255,255,255,0.6)",
          minHeight: "100vh",
          paddingTop: "50px"
        }}
      >

        <div className="container">

          <h2>{playlist.playlistName}</h2>

          <div className="mb-3">

            <button
              className="btn btn-warning me-2"
              onClick={shufflePlaylist}
            >
              Shuffle
            </button>

            <button
              className="btn btn-info"
              onClick={toggleRepeat}
            >
              {repeat ? "Repeat ON" : "Repeat OFF"}
            </button>

          </div>

          <h4 className="mt-4">Songs in Playlist</h4>

          <input
            type="text"
            placeholder="Search song in playlist..."
            className="form-control mb-3"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <table className="table table-bordered">

            <thead>
              <tr>
                <th>Song</th>
                <th>Artist</th>
                <th>Play</th>
                <th>Remove</th>
              </tr>
            </thead>

            <tbody>

              {playlist.songs &&
                playlist.songs
                  .filter((song) =>
                    song.songName
                      .toLowerCase()
                      .includes(searchTerm.toLowerCase())
                  )
                  .map((song, index) => (

                    <tr key={song._id || index}>

                      <td>{song.songName}</td>
                      <td>{song.artist}</td>

                      <td>
                        <button
                          className="btn btn-primary"
                          onClick={() => setCurrentSong(song.songUrl)}
                        >
                          ▶ Play
                        </button>
                      </td>

                      <td>
                        <button
                          className="btn btn-danger"
                          onClick={() => removeSong(song._id)}
                        >
                          Remove
                        </button>
                      </td>

                    </tr>

                  ))}

            </tbody>

          </table>

          <h4 className="mt-5">Add Songs</h4>

          <table className="table table-bordered">

            <thead>
              <tr>
                <th>Song</th>
                <th>Artist</th>
                <th>Add</th>
              </tr>
            </thead>

            <tbody>

              {songs.map((song, index) => (

                <tr key={song._id || index}>

                  <td>{song.songName}</td>
                  <td>{song.artist}</td>

                  <td>
                    <button
                      className="btn btn-success"
                      onClick={() => addSong(song._id)}
                    >
                      Add
                    </button>
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );

}

export default PlaylistDetails;