import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import musicbg from "../assets/musicbg.jpg";

function Songs() {

  const [songs, setSongs] = useState([]);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");

  useEffect(() => {
    fetchSongs();
    getUserRole();
  }, []);

  const getUserRole = () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      setRole(payload.role);
    } catch (error) {
      console.error("Error reading role from token");
    }
  };

  const fetchSongs = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:5000/api/songs",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setSongs(response.data);

    } catch (error) {
      console.error("Error fetching songs");
    }
  };

  const filteredSongs = songs.filter((song) =>
    song.songName.toLowerCase().includes(search.toLowerCase()) ||
    song.artist.toLowerCase().includes(search.toLowerCase()) ||
    song.album.toLowerCase().includes(search.toLowerCase())
  );

  const deleteSong = async (id) => {

    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This song will be permanently deleted",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Yes, delete it"
    });

    if (!result.isConfirmed) return;

    try {

      const token = localStorage.getItem("token");

      await axios.delete(
        `http://localhost:5000/api/songs/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      Swal.fire({
        icon: "success",
        title: "Deleted!",
        text: "Song has been removed from the library",
        timer: 1500,
        showConfirmButton: false
      });

      fetchSongs();

    } catch (error) {

      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to delete song"
      });

    }

  };

  const toggleVisibility = async (song) => {

    try {

      const token = localStorage.getItem("token");

      await axios.patch(
        `http://localhost:5000/api/songs/${song._id}/visibility`,
        { isVisible: !song.isVisible },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      Swal.fire({
        icon: "success",
        title: "Updated",
        text: song.isVisible ? "Song hidden" : "Song visible",
        timer: 1200,
        showConfirmButton: false
      });

      fetchSongs();

    } catch (error) {

      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to update visibility"
      });

    }

  };

  return (

  <div
    style={{
      minHeight: "100vh",
      backgroundImage: `url(${musicbg})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundAttachment: "fixed"
    }}
  >

    <div
      style={{
        background: "rgba(255,255,255,0.6)",
        minHeight: "100vh",
        paddingTop: "20px"
      }}
    >

      <div className="container mt-5">

        <div className="d-flex justify-content-between align-items-center">

          <h2>Music Library</h2>

          {role === "admin" && (
            <Link to="/admin/add-song" className="btn btn-success">
              Add Song
            </Link>
          )}

        </div>

        <input
          type="text"
          className="form-control mb-3"
          placeholder="Search by song, artist, album..."
          onChange={(e) => setSearch(e.target.value)}
        />

        <table className="table table-bordered">

          <thead>
            <tr>
              <th>Song</th>
              <th>Artist</th>
              <th>Album</th>
              <th>Music Director</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {filteredSongs.map((song) => (

              <tr key={song._id}>

                <td>
                  <Link to={`/songs/${song._id}`}>
                    {song.songName}
                  </Link>
                </td>

                <td>{song.artist}</td>
                <td>{song.album}</td>
                <td>{song.musicDirector}</td>

                <td>

                  {role === "admin" && (

                    <>

                      <Link
                        to={`/admin/edit-song/${song._id}`}
                        className="btn btn-warning me-2"
                      >
                        Edit
                      </Link>

                      <button
                        className="btn btn-danger me-2"
                        onClick={() => deleteSong(song._id)}
                      >
                        Delete
                      </button>

                      <button
                        className={`btn ${song.isVisible ? "btn-secondary" : "btn-success"}`}
                        onClick={() => toggleVisibility(song)}
                      >
                        {song.isVisible ? "Hide" : "Show"}
                      </button>

                    </>

                  )}

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  </div>

  );

}

export default Songs;


