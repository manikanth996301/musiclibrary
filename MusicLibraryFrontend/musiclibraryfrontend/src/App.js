
import React, { useState } from "react";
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
<Route path="/forgot-password" element={<ForgotPassword />} />
function Layout() {
  const location = useLocation();
  const isLoggedIn = localStorage.getItem("token");

  const hideNavbar =
    location.pathname === "/login" || location.pathname === "/register";

  const [currentSong, setCurrentSong] = useState(null);

  const stopSong = () => {
    setCurrentSong(null);
  };

  return (
    <>
      {isLoggedIn && !hideNavbar && <Navbar />}

      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/songs"
          element={
            isLoggedIn ? (
              <Songs setCurrentSong={setCurrentSong} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        <Route
          path="/songs/:id"
          element={
            isLoggedIn ? (
              <SongDetails setCurrentSong={setCurrentSong} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        <Route
          path="/playlists"
          element={isLoggedIn ? <Playlists /> : <Navigate to="/login" />}
        />

     
                <Route
  path="/playlists/:id"
  element={
    isLoggedIn ? (
      <PlaylistDetails setCurrentSong={setCurrentSong} />
    ) : (
      <Navigate to="/login" />
    )
  }
/>

        <Route
          path="/admin"
          element={isLoggedIn ? <AdminDashboard /> : <Navigate to="/login" />}
        />

        <Route
          path="/admin/add-song"
          element={isLoggedIn ? <AddSong /> : <Navigate to="/login" />}
        />

        <Route
          path="/admin/edit-song/:id"
          element={isLoggedIn ? <EditSong /> : <Navigate to="/login" />}
        />
<Route path="/forgot-password" element={<ForgotPassword />} />
<Route path="/reset-password/:token" element={<ResetPassword />} />
      </Routes>

      {currentSong && (
        <div
          style={{
            position: "fixed",
            bottom: 0,
            width: "100%",
            background: "#111",
            padding: "10px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            color: "white",
          }}
        >
          <span>🎵 Now Playing</span>

          <audio controls autoPlay style={{ width: "70%" }}>
            <source
              src={`http://localhost:5000${currentSong}`}
              type="audio/mpeg"
            />
          </audio>

          <button
            onClick={stopSong}
            style={{
              background: "red",
              border: "none",
              padding: "8px 12px",
              color: "white",
              cursor: "pointer",
            }}
          >
            Stop
          </button>
        </div>
      )}
    </>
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