import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import playlist from "../assets/playlist.jpg";

function Playlists() {

  const [playlists, setPlaylists] = useState([]);
  const [playlistName, setPlaylistName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");

  useEffect(() => {
    fetchPlaylists();
  }, []);

  const fetchPlaylists = async () => {
    try {

      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:5000/api/playlists",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setPlaylists(response.data);

    } catch (error) {
      console.error("Error fetching playlists");
    }
  };

  const createPlaylist = async (e) => {

    e.preventDefault();

    try {

      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/api/playlists",
        { playlistName },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setPlaylistName("");
      fetchPlaylists();

    } catch (error) {
      console.error("Error creating playlist");
    }

  };

  const deletePlaylist = async (id) => {

    try {

      const token = localStorage.getItem("token");

      await axios.delete(
        `http://localhost:5000/api/playlists/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      fetchPlaylists();

    } catch (error) {
      console.error("Error deleting playlist");
    }

  };

  const startEdit = (playlist) => {

    const pid = playlist._id || playlist.id;

    setEditingId(pid);
    setEditName(playlist.playlistName);

  };

  const updatePlaylist = async (id) => {

    try {

      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/api/playlists/${id}`,
        { playlistName: editName },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setEditingId(null);
      setEditName("");
      fetchPlaylists();

    } catch (error) {
      console.error("Error updating playlist");
    }

  };

  return (

    <div
      style={{
        minHeight: "100vh",
        backgroundImage: `url(${playlist})`,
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

          <h2>My Playlists</h2>

          <form onSubmit={createPlaylist} className="mb-4">

            <input
              type="text"
              placeholder="Playlist Name"
              className="form-control mb-2"
              value={playlistName}
              onChange={(e) => setPlaylistName(e.target.value)}
              required
            />

            <button type="submit" className="btn btn-success">
              Create Playlist
            </button>

          </form>

          <ul className="list-group">

            {playlists.map((playlist, index) => {

              const pid = playlist._id || playlist.id;

              return (

                <li
                  key={pid || index}
                  className="list-group-item d-flex justify-content-between align-items-center"
                >

                  {editingId === pid ? (

                    <>
                      <input
                        className="form-control me-2"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                      />

                      <button
                        className="btn btn-primary btn-sm me-2"
                        onClick={() => updatePlaylist(pid)}
                      >
                        Save
                      </button>

                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => setEditingId(null)}
                      >
                        Cancel
                      </button>
                    </>

                  ) : (

                    <>
                      <Link to={`/playlists/${pid}`}>
                        {playlist.playlistName}
                      </Link>

                      <div>

                        <button
                          className="btn btn-warning btn-sm me-2"
                          onClick={() => startEdit(playlist)}
                        >
                          Edit
                        </button>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => deletePlaylist(pid)}
                        >
                          Delete
                        </button>

                      </div>
                    </>

                  )}

                </li>

              );

            })}

          </ul>

        </div>

      </div>

    </div>

  );

}

export default Playlists;