import React, { useEffect, useState } from "react";
import axios from "axios";

function Notifications() {

  const [notifications, setNotifications] = useState([]);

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

      setNotifications(res.data.reverse());

    } catch (error) {

      console.error("Error fetching notifications", error);

    }

  };

  return (

    <div className="container mt-4">

      <h4>Notifications</h4>

      <ul className="list-group">

        {notifications.length === 0 ? (

          <li className="list-group-item text-muted">
            No notifications available
          </li>

        ) : (

          notifications.map((note) => (

            <li key={note._id} className="list-group-item">

              🔔 {note.message}

            </li>

          ))

        )}

      </ul>

    </div>

  );

}

export default Notifications;