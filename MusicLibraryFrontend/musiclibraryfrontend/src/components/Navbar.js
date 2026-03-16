import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [panelPos, setPanelPos] = useState({ top: 0, left: 0 });
  const navigate = useNavigate();
  const location = useLocation();
  const notifRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    fetchNotifications();
  }, []);

 
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target) &&
          triggerRef.current && !triggerRef.current.contains(e.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const fetchNotifications = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/notifications", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setNotifications(res.data);
    } catch (error) {
      console.error("Error fetching notifications");
    }
  };

  const handleNotifClick = () => {
    if (!showNotifications && triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      setPanelPos({ top: rect.top, left: rect.right + 8 });
    }
    setShowNotifications(!showNotifications);
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;

  const navItems = [
    { to: "/songs",     icon: "🎵", label: "Songs" },
    { to: "/playlists", icon: "📋", label: "Playlists" },
  ];

  const unreadCount = notifications.length;

  return (
    <div className="sidebar-nav">

      
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">🎵</div>
        <span className="sidebar-logo-text">MusicLib</span>
      </div>

     
      <nav className="sidebar-nav-items">
        <span className="sidebar-section-label">Menu</span>

        {navItems.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={`sidebar-item ${isActive(item.to) ? "active" : ""}`}
          >
            <span className="sidebar-item-icon">{item.icon}</span>
            {item.label}
          </Link>
        ))}

        <span className="sidebar-section-label" style={{ marginTop: "16px" }}>
          Library
        </span>

       
        <div
          ref={triggerRef}
          className="sidebar-item notif-trigger"
          onClick={handleNotifClick}
        >
          <span className="sidebar-item-icon">🔔</span>
          Notifications
          {unreadCount > 0 && (
            <span className="notif-badge">{unreadCount}</span>
          )}
        </div>

        <span className="sidebar-section-label" style={{ marginTop: "16px" }}>
          Admin
        </span>
        <Link
          to="/admin"
          className={`sidebar-item ${isActive("/admin") ? "active" : ""}`}
        >
          <span className="sidebar-item-icon">⚙️</span>
          Dashboard
        </Link>
      </nav>

     
      {showNotifications && (
        <div
          ref={notifRef}
          className="notif-panel"
          style={{ top: panelPos.top, left: panelPos.left }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="notif-panel-header">
            <span>Notifications</span>
            <span className="notif-count">{unreadCount} new</span>
          </div>
          <div className="notif-list">
            {notifications.length === 0 ? (
              <div className="notif-empty">No notifications yet</div>
            ) : (
              notifications.map((note) => (
                <div key={note._id} className="notif-item">
                  <div className="notif-dot" />
                  <div>
                    <div className="notif-msg">{note.message}</div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

     
      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="sidebar-avatar">
            {(localStorage.getItem("username") || "U")[0].toUpperCase()}
          </div>
          <span className="sidebar-username">
            {localStorage.getItem("username") || "User"}
          </span>
          <button className="sidebar-logout" onClick={logout}>
            Logout
          </button>
        </div>
      </div>

    </div>
  );
}

export default Navbar;