import React, { useState } from "react";
import axios from "axios";
import "../styles/AddAlbumModal.css";

function AddAlbumModal({ onClose, refreshAlbums }) {
  const [form, setForm] = useState({
    albumName: "", director: "", releaseDate: "",
  });
  const [loading, setLoading] = useState(false);

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "http://localhost:5000/api/albums",
        {
          albumName:   form.albumName,
          director:    form.director,
          releaseDate: form.releaseDate,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      refreshAlbums();
    } catch (error) {
      console.error("Error adding album", error);
    } finally {
      setLoading(false);
    }
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="aam-overlay" onClick={handleOverlayClick}>
      <div className="aam-modal">

        <button className="aam-close" onClick={onClose}>✕</button>

      
        <div className="aam-art-preview">
          <span className="aam-art-icon">💿</span>
          <div className="aam-art-label">Album Cover</div>
        </div>

        <div className="aam-title">Add New Album</div>
        <div className="aam-sub">Fill in the details to create an album</div>

        <form onSubmit={handleSubmit}>
          <div className="aam-field">
            <label className="aam-label">
              Album Name <span className="aam-req">*</span>
            </label>
            <input
              className="aam-input"
              placeholder="e.g. After Hours"
              value={form.albumName}
              onChange={set("albumName")}
              required
            />
          </div>

          <div className="aam-field">
            <label className="aam-label">Director / Music Director</label>
            <input
              className="aam-input"
              placeholder="e.g. Oscar Holter"
              value={form.director}
              onChange={set("director")}
            />
          </div>

          <div className="aam-field">
            <label className="aam-label">Release Date</label>
            <input
              type="date"
              className="aam-input"
              value={form.releaseDate}
              onChange={set("releaseDate")}
            />
          </div>

          <div className="aam-footer">
            <button type="submit" className="aam-add-btn" disabled={loading}>
              {loading ? "Adding..." : "＋ Add Album"}
            </button>
            <button type="button" className="aam-cancel-btn" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}

export default AddAlbumModal;