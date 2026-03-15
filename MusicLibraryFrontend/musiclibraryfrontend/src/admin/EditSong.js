

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import edit from "../assets/edit.jpg"; 

function EditSong() {

  const { id } = useParams();

  const [songName, setSongName] = useState("");
  const [artist, setArtist] = useState("");
  const [album, setAlbum] = useState("");
  const [musicDirector, setMusicDirector] = useState("");

  useEffect(() => {
    fetchSong();
  }, [id]);

  const fetchSong = async () => {

    const token = localStorage.getItem("token");

    const res = await axios.get(
      `http://localhost:5000/api/songs/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    const song = res.data;

    setSongName(song.songName);
    setArtist(song.artist);
    setAlbum(song.album);
    setMusicDirector(song.musicDirector);

  };

  const updateSong = async (e) => {

    e.preventDefault();

    const token = localStorage.getItem("token");

    await axios.put(
      `http://localhost:5000/api/songs/${id}`,
      {
        songName,
        artist,
        album,
        musicDirector
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    alert("Song Updated");

  };

  return (

    <div
      style={{
        minHeight: "100vh",
        backgroundImage: `url(${edit})`,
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

          <h2 className="mb-4">Edit Song</h2>

          <form onSubmit={updateSong}>

            <input
              type="text"
              className="form-control mb-3"
              value={songName}
              onChange={(e) => setSongName(e.target.value)}
            />

            <input
              type="text"
              className="form-control mb-3"
              value={artist}
              onChange={(e) => setArtist(e.target.value)}
            />

            <input
              type="text"
              className="form-control mb-3"
              value={album}
              onChange={(e) => setAlbum(e.target.value)}
            />

            <input
              type="text"
              className="form-control mb-3"
              value={musicDirector}
              onChange={(e) => setMusicDirector(e.target.value)}
            />

            <button className="btn btn-primary">
              Update Song
            </button>

          </form>

        </div>

      </div>

    </div>

  );
}

export default EditSong;