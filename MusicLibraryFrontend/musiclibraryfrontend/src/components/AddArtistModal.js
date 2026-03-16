import React, { useState } from "react";
import axios from "axios";
import "../styles/AddArtistModal.css";

function AddArtistModal({ onClose, refreshArtists }) {
  const [artistName, setArtistName] = useState("");
  const [loading,    setLoading]    = useState(false);

  const getInitials = (name) => {
    if (!name.trim()) return null;
    const parts = name.trim().split(" ");
    return parts.length >= 2
      ? parts[0][0].toUpperCase() + parts[1][0].toUpperCase()
      : name[0].toUpperCase();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "http://localhost:5000/api/artists",
        { artistName },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      refreshArtists();
    } catch (error) {
      console.error("Error adding artist", error);
    } finally {
      setLoading(false);
    }
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  const initials = getInitials(artistName);

  return (
    <div className="aarti-overlay" onClick={handleOverlayClick}>
      <div className="aarti-modal">

        <button className="aarti-close" onClick={onClose}>✕</button>

      
        <div className="aarti-avatar-wrap">
          <div className="aarti-avatar">
            <div className="aarti-avatar-inner">
              {initials
                ? <span className="aarti-initials">{initials}</span>
                : <span className="aarti-mic">🎤</span>
              }
            </div>
          </div>
        </div>

        <div className="aarti-title">Add New Artist</div>
        <div className="aarti-sub">Enter the artist's name to add them to the library</div>

        <form onSubmit={handleSubmit}>
          <div className="aarti-field">
            <label className="aarti-label">
              Artist Name <span className="aarti-req">*</span>
            </label>
            <input
              className="aarti-input"
              placeholder="e.g. Dua Lipa"
              value={artistName}
              onChange={(e) => setArtistName(e.target.value)}
              required
              autoFocus
            />
          </div>

          <div className="aarti-footer">
            <button type="submit" className="aarti-add-btn" disabled={loading}>
              {loading ? "Adding..." : "＋ Add Artist"}
            </button>
            <button type="button" className="aarti-cancel-btn" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}

export default AddArtistModal;