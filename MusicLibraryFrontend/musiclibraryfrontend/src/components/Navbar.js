

import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {

  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {

    try {

      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/notifications",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setNotifications(res.data);

    } catch (error) {

      console.error("Error fetching notifications");

    }

  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (

    <div className="navbar bg-dark text-white p-3 d-flex justify-content-between">

      <h4>Music Library</h4>

      <div>

        <Link to="/songs" className="btn btn-light me-2">
          Songs
        </Link>

        <Link to="/playlists" className="btn btn-light me-2">
          Playlists
        </Link>

        {/* Bell Icon */}
        <button
          className="btn btn-light me-2"
          onClick={() => setShowNotifications(!showNotifications)}
        >
          🔔
        </button>

        <button className="btn btn-danger" onClick={logout}>
          Logout
        </button>

      </div>

      {showNotifications && (
        <div
          className="position-absolute bg-white text-dark p-3 border"
          style={{ right: "50px", top: "60px", width: "300px" }}
        >

          <h6>Notifications</h6>

          {notifications.length === 0 ? (
            <p>No notifications</p>
          ) : (
            notifications.map((note) => (
              <div key={note._id} className="border-bottom p-2">
                🔔 {note.message}
              </div>
            ))
          )}

        </div>
      )}

    </div>

  );

}

export default Navbar;