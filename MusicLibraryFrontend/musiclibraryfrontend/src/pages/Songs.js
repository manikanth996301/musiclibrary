import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import "../styles/Songs.css";

const THUMB_COLORS = [
  "thumb-purple", "thumb-blue", "thumb-pink",
  "thumb-green", "thumb-amber"
];

function Songs({ setCurrentSong }) {
  const [songs, setSongs]   = useState([]);
  const [search, setSearch] = useState("");
  const [role, setRole]     = useState("");

  useEffect(() => {
    fetchSongs();
    getUserRole();
  }, []);

  const getUserRole = () => {
    const token = localStorage.getItem("token");
    if (!token) return;
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      setRole(payload.role);
    } catch (e) {
      console.error("Error reading role");
    }
  };

  const fetchSongs = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/songs", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSongs(res.data);
    } catch (e) {
      console.error("Error fetching songs");
    }
  };

  const filteredSongs = songs.filter((s) =>
    s.songName.toLowerCase().includes(search.toLowerCase()) ||
    s.artist.toLowerCase().includes(search.toLowerCase()) ||
    s.album.toLowerCase().includes(search.toLowerCase())
  );

  const deleteSong = async (id) => {
    const result = await Swal.fire({
      title: "Delete this song?",
      text: "This song will be permanently removed.",
      icon: "warning",
      background: "#1a1535",
      color: "#e0d8ff",
      showCancelButton: true,
      confirmButtonColor: "#7c4dff",
      cancelButtonColor: "#333",
      confirmButtonText: "Yes, delete it",
    });
    if (!result.isConfirmed) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:5000/api/songs/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      Swal.fire({
        icon: "success", title: "Deleted!",
        text: "Song removed from library.",
        background: "#1a1535", color: "#e0d8ff",
        timer: 1500, showConfirmButton: false,
      });
      fetchSongs();
    } catch (e) {
      Swal.fire({ icon: "error", title: "Error", text: "Failed to delete." });
    }
  };

  const toggleVisibility = async (song) => {
    try {
      const token = localStorage.getItem("token");
      await axios.patch(
        `http://localhost:5000/api/songs/${song._id}/visibility`,
        { isVisible: !song.isVisible },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      Swal.fire({
        icon: "success", title: "Updated",
        text: song.isVisible ? "Song hidden" : "Song visible",
        background: "#1a1535", color: "#e0d8ff",
        timer: 1200, showConfirmButton: false,
      });
      fetchSongs();
    } catch (e) {
      Swal.fire({ icon: "error", title: "Error", text: "Failed to update." });
    }
  };

  return (
    <div className="songs-page">

     
      <div className="songs-topbar">
        <div>
          <div className="songs-eyebrow">Browse</div>
          <h1 className="songs-title">Music Library</h1>
        </div>
        {role === "admin" && (
          <Link to="/admin/add-song" className="songs-add-btn">
            ＋ Add Song
          </Link>
        )}
      </div>

      
      <div className="songs-search-wrap">
        <span className="songs-search-icon">🔍</span>
        <input
          className="songs-search"
          type="text"
          placeholder="Search by song, artist, album..."
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      
      <div className="songs-table-wrap">
        <table className="songs-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Song</th>
              <th>Artist</th>
              <th>Album</th>
              <th>Director</th>
              <th>Status</th>
              {role === "admin" && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {filteredSongs.length === 0 ? (
              <tr>
                <td colSpan="7">
                  <div className="songs-empty">
                    <span className="songs-empty-icon">🎵</span>
                    <div className="songs-empty-title">No songs found</div>
                    <div className="songs-empty-sub">
                      {search
                        ? "Try a different search term"
                        : "Add your first song using the button above"}
                    </div>
                  </div>
                </td>
              </tr>
            ) : (
              filteredSongs.map((song, i) => (
                <tr key={song._id}>
                  <td className="songs-num">{i + 1}</td>
                  <td>
                    <div className="songs-cell">
                      <div className={`songs-thumb ${THUMB_COLORS[i % 5]}`}>
                        🎵
                      </div>
                      <div>
                        <Link to={`/songs/${song._id}`} className="songs-name">
                          {song.songName}
                        </Link>
                      </div>
                    </div>
                  </td>
                  <td className="col-artist">{song.artist}</td>
                  <td className="col-album">{song.album}</td>
                  <td className="col-dir">{song.musicDirector}</td>
                  <td>
                    <span className={`status-dot ${song.isVisible ? "dot-on" : "dot-off"}`} />
                    <span className={`status-label ${song.isVisible ? "label-on" : "label-off"}`}>
                      {song.isVisible ? "Visible" : "Hidden"}
                    </span>
                  </td>
                  {role === "admin" && (
                    <td>
                      <div className="songs-actions">
                        <button
                          className="act-play"
                          onClick={() => setCurrentSong(song.songUrl)}
                          title="Play"
                        >▶</button>
                        <Link
                          to={`/admin/edit-song/${song._id}`}
                          className="act-btn act-edit"
                        >Edit</Link>
                        <button
                          className="act-btn act-delete"
                          onClick={() => deleteSong(song._id)}
                        >Delete</button>
                        <button
                          className={`act-btn ${song.isVisible ? "act-hide" : "act-show"}`}
                          onClick={() => toggleVisibility(song)}
                        >
                          {song.isVisible ? "Hide" : "Show"}
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default Songs;