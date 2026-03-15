


import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import addsongs from "../assets/addsongs.jpg";
import cardback from "../assets/cardback.jpg";
function SongDetails({setCurrentSong}) {

  const { id } = useParams();
  const [song, setSong] = useState(null);

  useEffect(() => {
    fetchSong();
  }, [id]);

  const fetchSong = async () => {

    try {

      const token = localStorage.getItem("token");

      const response = await axios.get(
        `http://localhost:5000/api/songs/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setSong(response.data);

    } catch (error) {

      console.error("Error fetching song details");

    }

  };

  if (!song) {
    return <div className="container mt-5">Loading...</div>;
  }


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
        background: "rgba(255,255,255,0.9)",
        minHeight: "100vh",
        paddingTop: "40px"
      }}
    >
      <div className="container">

        <div className="card shadow-lg p-4">
        <div
  className="card shadow-lg p-4 text-white"
  style={{
    backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${cardback})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    border: "none"
  }}
>

          <h2 className="text-center mb-4">{song.songName}</h2>

          <div className="row">

            <div className="col-md-6 mb-3">
              <div
                className="p-3 border rounded text-white d-flex flex-column justify-content-center"
                style={{
                  backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${cardback})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  height: "120px"
                }}
              >
                <strong>Artist</strong>
                <p className="mb-0">{song.artist}</p>
              </div>
            </div>

            <div className="col-md-6 mb-3">
              <div
                className="p-3 border rounded text-white d-flex flex-column justify-content-center"
                style={{
                  backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${cardback})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  height: "120px"
                }}
              >
                <strong>Album</strong>
                <p className="mb-0">{song.album}</p>
              </div>
            </div>

            <div className="col-md-6 mb-3">
              <div
                className="p-3 border rounded text-white d-flex flex-column justify-content-center"
                style={{
                  backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${cardback})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  height: "120px"
                }}
              >
                <strong>Music Director</strong>
                <p className="mb-0">{song.musicDirector}</p>
              </div>
            </div>

            <div className="col-md-6 mb-3">
              <div
                className="p-3 border rounded text-white d-flex flex-column justify-content-center"
                style={{
                  backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${cardback})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  height: "120px"
                }}
              >
                <strong>Release Date</strong>
                <p className="mb-0">
                  {new Date(song.releaseDate).toLocaleDateString()}
                </p>
              </div>
            </div>

          </div>

          <div className="text-center mt-4">
           
            <button
  className="btn btn-success mb-3"
  onClick={() => setCurrentSong(song.songUrl)}
>
  Play Song
</button>

<audio controls style={{ width: "100%" }}>
  <source src={`http://localhost:5000${song.songUrl}`} type="audio/mpeg" />
</audio>
          </div>

        </div>

      </div>
    </div>
  </div>
  </div>
);
}

export default SongDetails;