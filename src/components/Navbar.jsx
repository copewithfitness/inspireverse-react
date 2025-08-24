import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">InspireVerse</Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">Product List</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/create">Add Product</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
