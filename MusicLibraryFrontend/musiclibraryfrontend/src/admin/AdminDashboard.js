import React from "react";
import { Link } from "react-router-dom";
import "../../src/styles/AdminDashboard.css"; 

function AdminDashboard() {
  const stats = [
    { icon: "🎵", label: "Total Songs",  value: "248", change: "↑ 12 this week", color: "green" },
    { icon: "📋", label: "Playlists",    value: "34",  change: "↑ 3 this week",  color: "green" },
    { icon: "👤", label: "Users",        value: "120", change: "↑ 8 new",        color: "blue"  },
    { icon: "🎤", label: "Artists",      value: "67",  change: "↑ 2 this week",  color: "green" },
  ];

  const actions = [
    {
      icon: "➕", accentClass: "ac-blue", iconClass: "ai-blue", btnClass: "ab-blue",
      title: "Add New Song",
      desc: "Upload a new track with metadata and audio file.",
      to: "/admin/add-song", label: "Go to Add Song",
    },
    {
      icon: "🎵", accentClass: "ac-teal", iconClass: "ai-teal", btnClass: "ab-teal",
      title: "View All Songs",
      desc: "Browse, manage visibility and delete songs from the library.",
      to: "/songs", label: "View Library",
    },
    {
      icon: "✏️", accentClass: "ac-amber", iconClass: "ai-amber", btnClass: "ab-amber",
      title: "Edit a Song",
      desc: "Update song details, artist info, album, or replace audio files.",
      to: "/songs", label: "Go to Songs",
    },
  ];

  return (
    <div className="admin-page">

      
      <div className="admin-topbar">
        <div className="admin-eyebrow">Admin</div>
        <h1 className="admin-title">Dashboard</h1>
        <p className="admin-sub">Manage your music library</p>
      </div>

      
      <div className="admin-stats-grid">
        {stats.map((s) => (
          <div className="admin-stat-card" key={s.label}>
            <div className="admin-stat-icon">{s.icon}</div>
            <div className="admin-stat-label">{s.label}</div>
            <div className="admin-stat-value">{s.value}</div>
            <div className={`admin-stat-change change-${s.color}`}>{s.change}</div>
          </div>
        ))}
      </div>

    
      <div className="admin-sec-label">Quick Actions</div>
      <div className="admin-actions-grid">
        {actions.map((a) => (
          <div className={`admin-action-card ${a.accentClass}`} key={a.title}>
            <div className={`admin-action-icon ${a.iconClass}`}>{a.icon}</div>
            <div className="admin-action-title">{a.title}</div>
            <div className="admin-action-desc">{a.desc}</div>
            <Link to={a.to} className={`admin-action-btn ${a.btnClass}`}>
              {a.label} →
            </Link>
          </div>
        ))}
      </div>

    
      <div className="admin-sec-label">Recent Activity</div>
      <div className="admin-activity-list">
        {[
          { msg: "Blinding Lights added to library",    time: "2 minutes ago", type: "add"  },
          { msg: "Levitating — metadata updated",       time: "1 hour ago",    type: "edit" },
          { msg: "Old Track removed from library",      time: "Yesterday",     type: "del"  },
          { msg: "Good 4 U added to library",           time: "2 days ago",    type: "add"  },
        ].map((a, i) => (
          <div className="admin-activity-row" key={i}>
            <div className={`admin-act-dot dot-${a.type}`} />
            <div className="admin-act-info">
              <div className="admin-act-msg">{a.msg}</div>
              <div className="admin-act-time">{a.time}</div>
            </div>
            <span className={`admin-act-badge badge-${a.type}`}>
              {a.type === "add" ? "Added" : a.type === "edit" ? "Edited" : "Deleted"}
            </span>
          </div>
        ))}
      </div>

    </div>
  );
}

export default AdminDashboard;