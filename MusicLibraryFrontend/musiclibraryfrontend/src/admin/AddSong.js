import React, { useState } from "react";
import axios from "axios";
import addsongs from "../assets/addsongs.jpg";
import Swal from "sweetalert2";
function AddSong() {

  const [movieName, setMovieName] = useState("");
  const [songName, setSongName] = useState("");
  const [artist, setArtist] = useState("");
  const [album, setAlbum] = useState("");
  const [musicDirector, setMusicDirector] = useState("");
  const [releaseDate, setReleaseDate] = useState("");
  const [audioUrl, setAudioUrl] = useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!songName || !artist || !audioUrl) {
      alert("Song Name, Artist and Audio URL are required");
      return;
    }

    try {

      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/api/songs",
        {
          movieName,
          songName,
          artist,
          album,
          musicDirector,
          releaseDate,
         songUrl: audioUrl
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      Swal.fire({
  icon: "success",
  title: "Song Added",
  text: "Song added successfully to the library",
  showConfirmButton: false,
  timer: 1500
});
      setMovieName("");
      setSongName("");
      setArtist("");
      setAlbum("");
      setMusicDirector("");
      setReleaseDate("");
      setAudioUrl("");

    } catch (error) {

     Swal.fire({
  icon: "error",
  title: "Error",
  text: "Failed to add the song. Please try again.",
  confirmButtonColor: "#ef4444"
});

    }

  };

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

          <h2>Add New Song</h2>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              placeholder="Movie Name"
              className="form-control mb-2"
              value={movieName}
              onChange={(e) => setMovieName(e.target.value)}
            />

            <input
              type="text"
              placeholder="Song Name"
              className="form-control mb-2"
              value={songName}
              onChange={(e) => setSongName(e.target.value)}
              required
            />

            <input
              type="text"
              placeholder="Artist"
              className="form-control mb-2"
              value={artist}
              onChange={(e) => setArtist(e.target.value)}
              required
            />

            <input
              type="text"
              placeholder="Album"
              className="form-control mb-2"
              value={album}
              onChange={(e) => setAlbum(e.target.value)}
            />

            <input
              type="text"
              placeholder="Music Director"
              className="form-control mb-2"
              value={musicDirector}
              onChange={(e) => setMusicDirector(e.target.value)}
            />

            <input
              type="date"
              className="form-control mb-2"
              value={releaseDate}
              onChange={(e) => setReleaseDate(e.target.value)}
            />
<input
  type="text"
  name="songUrl"
  placeholder="Audio URL"
  className="form-control mb-3"
  value={audioUrl}
  onChange={(e) => setAudioUrl(e.target.value)}
  required
/>

            <button className="btn btn-success">
              Add Song
            </button>

          </form>

        </div>

      </div>

    </div>

  );

}

export default AddSong;