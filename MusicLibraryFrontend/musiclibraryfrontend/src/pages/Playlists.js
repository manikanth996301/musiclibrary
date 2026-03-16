import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "../styles/Playlists.css";

const COLORS = ["pl-c0", "pl-c1", "pl-c2", "pl-c3", "pl-c4"];
const ICONS  = ["🎵", "🎸", "🎤", "🎹", "🎷"];

function Playlists() {
  const [playlists, setPlaylists]     = useState([]);
  const [playlistName, setPlaylistName] = useState("");
  const [editingId, setEditingId]     = useState(null);
  const [editName, setEditName]       = useState("");

  useEffect(() => { fetchPlaylists(); }, []);

  const fetchPlaylists = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/playlists", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPlaylists(res.data);
    } catch (e) { console.error("Error fetching playlists"); }
  };

  const createPlaylist = async (e) => {
    e.preventDefault();
    if (!playlistName.trim()) return;
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "http://localhost:5000/api/playlists",
        { playlistName },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setPlaylistName("");
      fetchPlaylists();
    } catch (e) { console.error("Error creating playlist"); }
  };

  const deletePlaylist = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:5000/api/playlists/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchPlaylists();
    } catch (e) { console.error("Error deleting playlist"); }
  };

  const startEdit = (pl) => {
    setEditingId(pl._id || pl.id);
    setEditName(pl.playlistName);
  };

  const updatePlaylist = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:5000/api/playlists/${id}`,
        { playlistName: editName },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setEditingId(null);
      setEditName("");
      fetchPlaylists();
    } catch (e) { console.error("Error updating playlist"); }
  };

  return (
    <div className="playlists-page">

     
      <div className="pl-topbar">
        <div className="pl-eyebrow">Your Collection</div>
        <h1 className="pl-title">My Playlists</h1>
      </div>

      <form className="pl-create-bar" onSubmit={createPlaylist}>
        <input
          className="pl-create-input"
          type="text"
          placeholder="Name your new playlist..."
          value={playlistName}
          onChange={(e) => setPlaylistName(e.target.value)}
          required
        />
        <button type="submit" className="pl-create-btn">
          ＋ Create Playlist
        </button>
      </form>

      <div className="pl-section-label">All Playlists</div>

    
      <div className="pl-grid">
        {playlists.length === 0 && (
          <div className="pl-empty">No playlists yet — create one above</div>
        )}

        {playlists.map((pl, i) => {
          const pid = pl._id || pl.id;
          const colorClass = COLORS[i % 5];
          const icon = ICONS[i % 5];

       
          if (editingId === pid) {
            return (
              <div key={pid} className="pl-edit-card">
                <input
                  className="pl-edit-input"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  autoFocus
                />
                <div className="pl-edit-btns">
                  <button className="pl-save-btn" onClick={() => updatePlaylist(pid)}>
                    Save
                  </button>
                  <button className="pl-cancel-btn" onClick={() => setEditingId(null)}>
                    Cancel
                  </button>
                </div>
              </div>
            );
          }

        
          return (
            <div key={pid} className="pl-card">
              <Link to={`/playlists/${pid}`} className="pl-art-link">
                <div className={`pl-art ${colorClass}`}>
                  <span className="pl-art-icon">{icon}</span>
                  <div className="pl-art-overlay">
                    <div className="pl-play-circle">▶</div>
                  </div>
                </div>
              </Link>
              <Link to={`/playlists/${pid}`} className="pl-name">
                {pl.playlistName}
              </Link>
              <div className="pl-count">
                {pl.songs?.length ?? 0} songs
              </div>
              <div className="pl-actions">
                <button className="pl-act-btn pl-edit-btn" onClick={() => startEdit(pl)}>
                  Edit
                </button>
                <button className="pl-act-btn pl-del-btn" onClick={() => deletePlaylist(pid)}>
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Playlists;