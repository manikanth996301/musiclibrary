import React from "react";
import { Link } from "react-router-dom";

function AdminDashboard() {

  return (

    <div className="container mt-5">

      <h2 className="mb-4">Admin Dashboard</h2>

      <div className="d-flex flex-wrap gap-3">

        <Link to="/admin/add-song" className="btn btn-primary">
          Add Song
        </Link>

        <Link to="/songs" className="btn btn-secondary">
          View Songs
        </Link>

        <Link to="/admin/edit-song" className="btn btn-warning">
          Edit Song
        </Link>

      </div>

    </div>

  );

}

export default AdminDashboard;