import React from 'react';

const Header = ({ count, theme, toggleTheme }) => {
  return (
    <nav className="navbar navbar-expand-lg sticky-top shadow px-3">
      <div className="container-fluid">
        {/* LOGO (Requirement 1) */}
        <a className="navbar-brand fw-bold d-flex align-items-center" href="#">
          <div className="logo-box me-2">CM</div>
          <span>CARRIO <span className="text-danger">MOTORS</span></span>
        </a>

        {/* DYNAMIC VISITOR COUNT (Requirement: Top Right Corner) */}
        <div className="d-flex align-items-center order-lg-last ms-lg-4">
          <div className="visitor-badge">
            <span className="dot"></span>
            VISITORS: {count.toLocaleString()}
          </div>
          <button className="btn btn-sm ms-3 border-0" onClick={toggleTheme}>
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* MENU (Requirement 4 & 8) */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><a className="nav-link" href="#home">Home</a></li>
            <li className="nav-item"><a className="nav-link" href="#brands">Brands</a></li>
            <li className="nav-item"><a className="nav-link" href="#finance">Finance</a></li>
            <li className="nav-item"><a className="nav-link" href="#gallery">Gallery</a></li>
            <li className="nav-item"><a className="nav-link" href="#contact">Contact Us</a></li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;