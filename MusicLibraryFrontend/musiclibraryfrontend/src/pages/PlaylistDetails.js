import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import "../styles/PlaylistDetails.css";

const THUMB_COLORS = ["pd-tc0","pd-tc1","pd-tc2","pd-tc3","pd-tc4"];

function PlaylistDetails({ setCurrentSong }) {
  const { id } = useParams();
  const [playlist, setPlaylist]     = useState(null);
  const [songs, setSongs]           = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [addSearch, setAddSearch]   = useState("");
  const [repeat, setRepeat]         = useState(false);

  useEffect(() => {
    fetchPlaylist();
    fetchSongs();
  }, []);

  const fetchPlaylist = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`http://localhost:5000/api/playlists/${id}`, {
        headers: { Authorization: `Bearer ${token}`, "Cache-Control": "no-cache" },
      });
      setPlaylist(res.data);
    } catch (e) { console.error("Error loading playlist"); }
  };

  const fetchSongs = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/songs", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSongs(res.data);
    } catch (e) { console.error("Error fetching songs"); }
  };

  const addSong = async (songId) => {
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        `http://localhost:5000/api/playlists/${id}/add-song`,
        { songId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchPlaylist();
    } catch (e) { console.error("Error adding song"); }
  };

  const removeSong = async (songId) => {
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        `http://localhost:5000/api/playlists/${id}/remove-song`,
        { songId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchPlaylist();
    } catch (e) { console.error("Error removing song"); }
  };

  const shufflePlaylist = () => {
    const shuffled = [...playlist.songs].sort(() => Math.random() - 0.5);
    setPlaylist({ ...playlist, songs: shuffled });
  };

  const isInPlaylist = (songId) =>
    playlist?.songs?.some((s) => s._id === songId);

  if (!playlist) {
    return (
      <div className="pd-loading">
        <div className="pd-spinner" />
        Loading playlist...
      </div>
    );
  }

  const filteredPlaylistSongs = (playlist.songs || []).filter((s) =>
    s.songName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.artist.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredAllSongs = songs.filter((s) =>
    s.songName.toLowerCase().includes(addSearch.toLowerCase()) ||
    s.artist.toLowerCase().includes(addSearch.toLowerCase())
  );

  return (
    <div className="pd-page">

    
      <div className="pd-hero">
        <div className="pd-hero-art">🎵</div>
        <div className="pd-hero-info">
          <div className="pd-eyebrow">Playlist</div>
          <h1 className="pd-title">{playlist.playlistName}</h1>
          <div className="pd-meta">
            {playlist.songs?.length ?? 0} songs &nbsp;·&nbsp; curated by you
          </div>
          <div className="pd-controls">
            <button
              className="pd-play-all"
              onClick={() => playlist.songs?.[0] && setCurrentSong(playlist.songs[0].songUrl)}
            >
              ▶ &nbsp;Play All
            </button>
            <button
              className="pd-icon-btn"
              onClick={shufflePlaylist}
              title="Shuffle"
            >⇄</button>
            <button
              className={`pd-icon-btn ${repeat ? "active" : ""}`}
              onClick={() => setRepeat(!repeat)}
              title="Repeat"
            >↻</button>
          </div>
        </div>
      </div>

      <div className="pd-body">

      
        <div className="pd-section-label">Songs in playlist</div>
        <div className="pd-search-wrap">
          <span className="pd-s-icon">🔍</span>
          <input
            className="pd-search"
            placeholder="Search in playlist..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="pd-song-list">
          {filteredPlaylistSongs.length === 0 ? (
            <div className="pd-empty">No songs in this playlist yet</div>
          ) : (
            filteredPlaylistSongs.map((song, i) => (
              <div className="pd-song-row" key={song._id || i}>
                <div className="pd-num">{i + 1}</div>
                <div className={`pd-thumb ${THUMB_COLORS[i % 5]}`}>🎵</div>
                <div className="pd-song-info">
                  <div className="pd-song-name">{song.songName}</div>
                  <div className="pd-song-artist">{song.artist}</div>
                </div>
                <div className="pd-row-actions">
                  <button
                    className="pd-play-btn"
                    onClick={() => setCurrentSong(song.songUrl)}
                  >▶</button>
                  <button
                    className="pd-remove-btn"
                    onClick={() => removeSong(song._id)}
                  >Remove</button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="pd-divider" />

      
        <div className="pd-section-label">Add more songs</div>
        <div className="pd-search-wrap">
          <span className="pd-s-icon">🔍</span>
          <input
            className="pd-search"
            placeholder="Search all songs..."
            value={addSearch}
            onChange={(e) => setAddSearch(e.target.value)}
          />
        </div>

        <div className="pd-song-list">
          {filteredAllSongs.map((song, i) => (
            <div className="pd-song-row" key={song._id || i}>
              <div className="pd-num">{i + 1}</div>
              <div className={`pd-thumb ${THUMB_COLORS[i % 5]}`}>🎵</div>
              <div className="pd-song-info">
                <div className="pd-song-name">{song.songName}</div>
                <div className="pd-song-artist">{song.artist}</div>
              </div>
              <div className="pd-row-actions">
                {isInPlaylist(song._id) ? (
                  <span className="pd-added-badge">✓ Added</span>
                ) : (
                  <button className="pd-add-btn" onClick={() => addSong(song._id)}>
                    ＋ Add
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default PlaylistDetails;