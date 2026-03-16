import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Notifications.css";

const TYPE_ICONS = {
  song:     "🎵",
  playlist: "📋",
  system:   "⚙️",
  alert:    "🔔",
};

function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter]               = useState("all");

  useEffect(() => { fetchNotifications(); }, []);

  const fetchNotifications = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/notifications", {
        headers: { Authorization: `Bearer ${token}` },
      });
     
      setNotifications(res.data.reverse().map(n => ({ ...n, read: false })));
    } catch (e) {
      console.error("Error fetching notifications", e);
    }
  };

  const markRead = (id) => {
    setNotifications(notifications.map(n =>
      n._id === id ? { ...n, read: true } : n
    ));
  };

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const filtered = notifications.filter(n => {
    if (filter === "unread")   return !n.read;
    if (filter === "song")     return n.type === "song";
    if (filter === "playlist") return n.type === "playlist";
    return true;
  });

  return (
    <div className="notif-page">

   
      <div className="notif-topbar">
        <div>
          <div className="notif-eyebrow">Activity</div>
          <h1 className="notif-title">Notifications</h1>
        </div>
        <div className="notif-header-right">
          <span className="notif-badge-count">
            {unreadCount > 0 ? `${unreadCount} new` : "All read"}
          </span>
          {unreadCount > 0 && (
            <button className="notif-mark-all" onClick={markAllRead}>
              ✓ Mark all read
            </button>
          )}
        </div>
      </div>

      <div className="notif-filters">
        {["all", "unread", "song", "playlist"].map(f => (
          <button
            key={f}
            className={`notif-filter-btn ${filter === f ? "active" : ""}`}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

     
      <div className="notif-list">
        {filtered.length === 0 ? (
          <div className="notif-empty">
            <span className="notif-empty-icon">🔔</span>
            No notifications here
          </div>
        ) : (
          filtered.map(note => (
            <div
              key={note._id}
              className={`notif-item ${!note.read ? "unread" : ""}`}
              onClick={() => markRead(note._id)}
            >
              <div className={`notif-icon-wrap type-${note.type || "alert"}`}>
                {TYPE_ICONS[note.type] || "🔔"}
              </div>
              <div className="notif-body">
                <div className="notif-msg">{note.message}</div>
                <div className="notif-time">
                  {note.createdAt
                    ? new Date(note.createdAt).toLocaleString()
                    : "Just now"}
                </div>
              </div>
              <div className="notif-right">
                {!note.read
                  ? <div className="notif-unread-dot" />
                  : <span className="notif-read-icon">✓</span>
                }
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Notifications;