import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "../styles/EditSong.css";

function EditSong() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    songName: "", artist: "", album: "", musicDirector: "",
  });
  const [original, setOriginal] = useState(null);
  const [changed, setChanged]   = useState({});
  const [loading, setLoading]   = useState(true);

  useEffect(() => { fetchSong(); }, [id]);

  const fetchSong = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`http://localhost:5000/api/songs/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const s = res.data;
      const data = {
        songName: s.songName || "", artist: s.artist || "",
        album: s.album || "", musicDirector: s.musicDirector || "",
      };
      setForm(data);
      setOriginal(data);
    } catch (e) {
      Swal.fire({ icon:"error", title:"Error", text:"Failed to load song.",
        background:"#1a1535", color:"#e0d8ff", confirmButtonColor:"#7c4dff" });
    } finally { setLoading(false); }
  };

  const handleChange = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
    setChanged({ ...changed, [field]: true });
  };

  const discardChanges = () => {
    if (original) { setForm(original); setChanged({}); }
  };

  const updateSong = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:5000/api/songs/${id}`,
        { songName: form.songName, artist: form.artist,
          album: form.album, musicDirector: form.musicDirector },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      Swal.fire({
        icon: "success", title: "Updated!",
        text: "Song details have been saved.",
        background: "#1a1535", color: "#e0d8ff",
        showConfirmButton: false, timer: 1500,
      });
      setOriginal(form);
      setChanged({});
    } catch (e) {
      Swal.fire({ icon:"error", title:"Error", text:"Failed to update song.",
        background:"#1a1535", color:"#e0d8ff", confirmButtonColor:"#7c4dff" });
    }
  };

  if (loading) {
    return (
      <div className="es-loading">
        <div className="es-spinner" /> Loading song...
      </div>
    );
  }

  return (
    <div className="es-page">
      <button className="es-back-btn" onClick={() => navigate("/songs")}>
        ← Back to Songs
      </button>

      <div className="es-eyebrow">Admin · Songs</div>
      <h1 className="es-title">Edit Song</h1>
      <p className="es-sub">Update the track's metadata in the library</p>

     
      <div className="es-preview">
        <div className="es-preview-thumb">🎵</div>
        <div>
          <div className="es-preview-name">{form.songName || "—"}</div>
          <div className="es-preview-artist">
            {form.artist || "—"} · {form.album || "—"}
          </div>
        </div>
        <span className="es-editing-badge">Editing</span>
      </div>

      {/* Form */}
      <form className="es-card" onSubmit={updateSong}>
        <div className="es-sec-label">Track Info</div>

        <div className="es-grid">
          <div className="es-field">
            <label className="es-label">
              Song Name <span className="es-req">*</span>
              {changed.songName && <span className="es-dot" />}
            </label>
            <input className="es-input" value={form.songName}
              onChange={handleChange("songName")} required />
          </div>
          <div className="es-field">
            <label className="es-label">
              Artist <span className="es-req">*</span>
              {changed.artist && <span className="es-dot" />}
            </label>
            <input className="es-input" value={form.artist}
              onChange={handleChange("artist")} required />
          </div>
        </div>

        <div className="es-grid">
          <div className="es-field">
            <label className="es-label">
              Album {changed.album && <span className="es-dot" />}
            </label>
            <input className="es-input" value={form.album}
              onChange={handleChange("album")} />
          </div>
          <div className="es-field">
            <label className="es-label">
              Music Director {changed.musicDirector && <span className="es-dot" />}
            </label>
            <input className="es-input" value={form.musicDirector}
              onChange={handleChange("musicDirector")} />
          </div>
        </div>

        <div className="es-divider" />

        <div className="es-footer">
          <button type="submit" className="es-submit-btn">✓ Update Song</button>
          <button type="button" className="es-cancel-btn" onClick={discardChanges}>
            Discard Changes
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditSong;