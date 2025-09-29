import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
    return (
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
        <div className="container">
          <a className="navbar-brand" href="/">
            <i className="bi bi-book-fill text-primary me-2"></i>BookShop
          </a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarContent">
            <ul className="navbar-nav me-auto">
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                  <i className="bi bi-list-ul me-1"></i>Select Genre
                </a>
                <ul className="dropdown-menu">
                  <li><a className="dropdown-item" href="#"><i className="bi bi-book me-1"></i>Fiction</a></li>
                  <li><a className="dropdown-item" href="#"><i className="bi bi-book me-1"></i>Non-Fiction</a></li>
                </ul>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/"><i className="bi bi-house-door me-1"></i>Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/book"><i className="bi bi-house-door me-1"></i>Book</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/team"><i className="bi bi-people me-1"></i>Team</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/contact"><i className="bi bi-envelope me-1"></i>Contact</Link>
              </li>
            </ul>
            <form className="d-flex mx-auto">
              <div className="input-group">
                <span className="input-group-text"><i className="bi bi-search"></i></span>
                <input className="form-control" type="search" placeholder="Search books..." aria-label="Search" />
              </div>
            </form>
            <ul className="navbar-nav ms-auto">
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                  <i className="bi bi-bookshelf me-1"></i>Book Services
                </a>
                <ul className="dropdown-menu">
                  <li><a className="dropdown-item" href="#"><i className="bi bi-search me-1"></i>Browse Books</a></li>
                  <li><a className="dropdown-item" href="#"><i className="bi bi-box-seam me-1"></i>Packages</a></li>
                </ul>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#"><i className="bi bi-tags me-1"></i>Offers</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#"><i className="bi bi-person-circle me-1"></i>Login</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    );
  }

export default Navbar;