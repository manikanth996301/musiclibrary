import React, { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import AddAlbumModal from "../components/AddAlbumModal";
import AddArtistModal from "../components/AddArtistModal";
import "../styles/AddSong.css";

function AddSong() {
  const [form, setForm] = useState({
    movieName: "", songName: "", musicDirector: "", releaseDate: "", songUrl: "",
  });
  const [selectedArtist, setSelectedArtist] = useState(null);
  const [selectedAlbum,  setSelectedAlbum]  = useState(null);
  const [artists,        setArtists]        = useState([]);
  const [albums,         setAlbums]         = useState([]);
  const [showAlbumModal,  setShowAlbumModal]  = useState(false);
  const [showArtistModal, setShowArtistModal] = useState(false);

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  useEffect(() => {
    fetchArtists();
    fetchAlbums();
  }, []);

  const fetchArtists = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/artists", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setArtists(res.data);
    } catch (e) {
      console.error("Error fetching artists", e);
    }
  };

  const fetchAlbums = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/albums", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAlbums(res.data);
    } catch (e) {
      console.error("Error fetching albums", e);
    }
  };

  const getInitials = (name) => {
    if (!name) return "?";
    const parts = name.trim().split(" ");
    return parts.length >= 2
      ? parts[0][0].toUpperCase() + parts[1][0].toUpperCase()
      : name[0].toUpperCase();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.songName || !selectedArtist || !form.songUrl) {
      Swal.fire({
        icon: "warning", title: "Missing Fields",
        text: "Song Name, Artist and Audio URL are required.",
        background: "#1a1535", color: "#e0d8ff",
        confirmButtonColor: "#7c4dff",
      });
      return;
    }
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "http://localhost:5000/api/songs",
        {
          movieName:     form.movieName,
          songName:      form.songName,
          musicDirector: form.musicDirector,
          releaseDate:   form.releaseDate,
          songUrl:       form.songUrl,
          artist:        selectedArtist._id,
          album:         selectedAlbum ? selectedAlbum._id : null,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      Swal.fire({
        icon: "success", title: "Song Added!",
        text: "Track has been added to the library.",
        background: "#1a1535", color: "#e0d8ff",
        showConfirmButton: false, timer: 1500,
      });
      setForm({ movieName: "", songName: "", musicDirector: "", releaseDate: "", songUrl: "" });
      setSelectedArtist(null);
      setSelectedAlbum(null);
    } catch (e) {
      Swal.fire({
        icon: "error", title: "Error",
        text: "Failed to add song. Please try again.",
        background: "#1a1535", color: "#e0d8ff",
        confirmButtonColor: "#7c4dff",
      });
    }
  };

  const handleClear = () => {
    setForm({ movieName: "", songName: "", musicDirector: "", releaseDate: "", songUrl: "" });
    setSelectedArtist(null);
    setSelectedAlbum(null);
  };

  return (
    <div className="addsong-page">
      <div className="addsong-eyebrow">Admin · Songs</div>
      <h1 className="addsong-title">Add New Song</h1>
      <p className="addsong-sub">Fill in the details to add a track to the library</p>

      <form className="addsong-card" onSubmit={handleSubmit}>

      
        <div className="addsong-sec-label">Track Details</div>
        <div className="addsong-grid">
          <div className="addsong-field">
            <label className="addsong-label">Movie / Film Name</label>
            <input className="addsong-input" placeholder="e.g. Inception"
              value={form.movieName} onChange={set("movieName")} />
          </div>
          <div className="addsong-field">
            <label className="addsong-label">
              Song Name <span className="addsong-req">*</span>
            </label>
            <input className="addsong-input" placeholder="e.g. Blinding Lights"
              value={form.songName} onChange={set("songName")} required />
          </div>
        </div>

        <div className="addsong-grid">
          <div className="addsong-field">
            <label className="addsong-label">Music Director</label>
            <input className="addsong-input" placeholder="e.g. Hans Zimmer"
              value={form.musicDirector} onChange={set("musicDirector")} />
          </div>
          <div className="addsong-field">
            <label className="addsong-label">Release Date</label>
            <input type="date" className="addsong-input"
              value={form.releaseDate} onChange={set("releaseDate")} />
          </div>
        </div>

        <div className="addsong-divider" />

      
        <div className="addsong-sec-label">
          Artist <span className="addsong-req">*</span>
        </div>
        <div className="addsong-circles-row">
          {artists.map((a) => (
            <div
              key={a._id}
              className={`addsong-circle-item ${selectedArtist?._id === a._id ? "selected" : ""}`}
              onClick={() => setSelectedArtist(a)}
            >
              <div className="addsong-circle-avatar">
                <span>{getInitials(a.artistName)}</span>
              </div>
              <div className="addsong-circle-name">{a.artistName}</div>
            </div>
          ))}
          <div className="addsong-circle-item" onClick={() => setShowArtistModal(true)}>
            <div className="addsong-circle-avatar addsong-add-circle">＋</div>
            <div className="addsong-circle-name">Add Artist</div>
          </div>
        </div>

        <div className="addsong-divider" />

      
        <div className="addsong-sec-label">Album</div>
        <div className="addsong-albums-row">
          {albums.map((al) => (
            <div
              key={al._id}
              className={`addsong-album-card ${selectedAlbum?._id === al._id ? "selected" : ""}`}
              onClick={() => setSelectedAlbum(al)}
            >
              <div className="addsong-album-cover">
                <span>💿</span>
              </div>
              <div className="addsong-album-name">{al.albumName}</div>
            </div>
          ))}
          <div className="addsong-album-card" onClick={() => setShowAlbumModal(true)}>
            <div className="addsong-album-cover addsong-add-square">＋</div>
            <div className="addsong-album-name">Add Album</div>
          </div>
        </div>

        <div className="addsong-divider" />

        <div className="addsong-sec-label">
          Audio Source <span className="addsong-req">*</span>
        </div>
        <div className="addsong-field" style={{ marginBottom: 0 }}>
          <label className="addsong-label">
            Audio URL <span className="addsong-req">*</span>
          </label>
          <input
            className="addsong-input"
            placeholder="https://... or /uploads/song.mp3"
            value={form.songUrl}
            onChange={set("songUrl")}
            required
          />
        </div>

        <div className="addsong-footer">
          <button type="submit" className="addsong-submit-btn">＋ Add Song</button>
          <button type="button" className="addsong-cancel-btn" onClick={handleClear}>
            Clear
          </button>
        </div>

      </form>

    
      {showAlbumModal && (
        <AddAlbumModal
          onClose={() => setShowAlbumModal(false)}
          refreshAlbums={() => { fetchAlbums(); setShowAlbumModal(false); }}
        />
      )}
      {showArtistModal && (
        <AddArtistModal
          onClose={() => setShowArtistModal(false)}
          refreshArtists={() => { fetchArtists(); setShowArtistModal(false); }}
        />
      )}
    </div>
  );
}

export default AddSong;