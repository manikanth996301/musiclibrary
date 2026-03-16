import React, { useState, useEffect, useRef } from "react";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Songs from "./pages/Songs";
import SongDetails from "./pages/SongDetails";
import Playlists from "./pages/Playlists";
import PlaylistDetails from "./pages/PlaylistDetails";
import AdminDashboard from "./admin/AdminDashboard";
import AddSong from "./admin/AddSong";
import EditSong from "./admin/EditSong";
import Navbar from "./components/Navbar";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import "./styles/App.css";


function getRole() {
  const token = localStorage.getItem("token");
  if (!token) return null;
  try {
    return JSON.parse(atob(token.split(".")[1])).role;
  } catch {
    return null;
  }
}

function PrivateRoute({ children }) {
  const isLoggedIn = localStorage.getItem("token");
  return isLoggedIn ? children : <Navigate to="/login" />;
}


function AdminRoute({ children }) {
  const isLoggedIn = localStorage.getItem("token");
  if (!isLoggedIn) return <Navigate to="/login" />;
  if (getRole() !== "admin") return <Navigate to="/songs" />;
  return children;
}


function Layout() {
  const location   = useLocation();
  const isLoggedIn = localStorage.getItem("token");
  const [currentSong, setCurrentSong] = useState(null);

  
  const audioRef = useRef(null);

  useEffect(() => {
    if (audioRef.current && currentSong) {
      audioRef.current.load();
      audioRef.current.play().catch(err => console.error("Playback error:", err));
    }
  }, [currentSong]);

  const hideNavbar =
    location.pathname === "/login"    ||
    location.pathname === "/register" ||
    location.pathname.startsWith("/forgot-password") ||
    location.pathname.startsWith("/reset-password");

  const stopSong = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setCurrentSong(null);
  };

  return (
    <div className="app-shell">

      
      {isLoggedIn && !hideNavbar && (
        <aside className="sidebar">
          <Navbar />
        </aside>
      )}

     
      <main className={`main-content ${(!isLoggedIn || hideNavbar) ? "no-sidebar" : ""}`}>
        <Routes>

        
          <Route path="/"                      element={<Navigate to="/login" />} />
          <Route path="/login"                 element={<Login />} />
          <Route path="/register"              element={<Register />} />
          <Route path="/forgot-password"       element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />

          <Route path="/songs" element={
            <PrivateRoute><Songs setCurrentSong={setCurrentSong} /></PrivateRoute>
          }/>
          <Route path="/songs/:id" element={
            <PrivateRoute><SongDetails setCurrentSong={setCurrentSong} /></PrivateRoute>
          }/>
          <Route path="/playlists" element={
            <PrivateRoute><Playlists /></PrivateRoute>
          }/>
          <Route path="/playlists/:id" element={
            <PrivateRoute><PlaylistDetails setCurrentSong={setCurrentSong} /></PrivateRoute>
          }/>

          <Route path="/admin" element={
            <AdminRoute><AdminDashboard /></AdminRoute>
          }/>
          <Route path="/admin/add-song" element={
            <AdminRoute><AddSong /></AdminRoute>
          }/>
          <Route path="/admin/edit-song/:id" element={
            <AdminRoute><EditSong /></AdminRoute>
          }/>

         
          <Route path="*" element={<Navigate to="/login" />} />

        </Routes>
      </main>

      {currentSong && isLoggedIn && !hideNavbar && (
        <div className="bottom-player">
          <div className="now-playing-info">
            <div className="np-thumb">🎵</div>
            <div>
              <div className="np-title">Now Playing</div>
              <div className="np-artist">Your Music</div>
            </div>
          </div>
          <div className="player-center">
            
            <audio
              ref={audioRef}
              controls
              className="audio-player"
            >
              <source src={`http://localhost:5000${currentSong}`} type="audio/mpeg" />
            </audio>
          </div>
          <button className="stop-btn" onClick={stopSong}>■ Stop</button>
        </div>
      )}

    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

export default App;