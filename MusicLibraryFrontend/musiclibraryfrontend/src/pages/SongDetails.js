import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/SongDetails.css";

const INFO_CARDS = [
  { key: "artist",        label: "Artist",         icon: "🎤", cls: "ic-purple" },
  { key: "album",         label: "Album",          icon: "💿", cls: "ic-blue"   },
  { key: "musicDirector", label: "Music Director", icon: "🎼", cls: "ic-pink"   },
  { key: "releaseDate",   label: "Release Date",   icon: "📅", cls: "ic-teal"   },
];

function SongDetails({ setCurrentSong }) {
  const { id }      = useParams();
  const navigate    = useNavigate();
  const [song, setSong] = useState(null);

  useEffect(() => { fetchSong(); }, [id]);

  const fetchSong = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`http://localhost:5000/api/songs/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSong(res.data);
    } catch (e) {
      console.error("Error fetching song details");
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "—";
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric", month: "short", day: "numeric",
    });
  };

  const getValue = (key) => {
    if (key === "releaseDate") return formatDate(song.releaseDate);
    return song[key] || "—";
  };

  if (!song) {
    return (
      <div className="sd-loading">
        <div className="sd-spinner" /> Loading song...
      </div>
    );
  }

  return (
    <div className="sd-page">

   
      <div className="sd-hero">
        <div className="sd-hero-art">🎵</div>
        <div className="sd-hero-info">
          <div className="sd-eyebrow">Song Details</div>
          <h1 className="sd-title">{song.songName}</h1>
          <div className="sd-artist">{song.artist}</div>
          <div className="sd-tags">
            {song.album      && <span className="sd-tag">💿 {song.album}</span>}
            {song.movieName  && <span className="sd-tag">🎬 {song.movieName}</span>}
            {song.releaseDate && (
              <span className="sd-tag">
                📅 {new Date(song.releaseDate).getFullYear()}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="sd-controls-bar">
        <button
          className="sd-play-main"
          onClick={() => setCurrentSong(song.songUrl)}
        >
          ▶ &nbsp;Play Song
        </button>
        <div className="sd-icon-btn" title="Add to playlist">＋</div>
        <div className="sd-icon-btn" title="Like">♥</div>
        <div className="sd-icon-btn" title="Back"
          onClick={() => navigate("/songs")}>←</div>
      </div>

      <div className="sd-body">

       
        <div className="sd-info-grid">
          {INFO_CARDS.map(({ key, label, icon, cls }) => (
            <div className="sd-info-card" key={key}>
              <div className={`sd-info-icon ${cls}`}>{icon}</div>
              <div>
                <div className="sd-info-label">{label}</div>
                <div className="sd-info-value">{getValue(key)}</div>
              </div>
            </div>
          ))}
        </div>

       
        <div className="sd-player-section">
          <div className="sd-player-label">Audio Player</div>
          <audio
            controls
            className="sd-audio"
            src={`http://localhost:5000${song.songUrl}`}
          >
            <source src={`http://localhost:5000${song.songUrl}`} type="audio/mpeg" />
          </audio>
        </div>

      </div>
    </div>
  );
}

export default SongDetails;