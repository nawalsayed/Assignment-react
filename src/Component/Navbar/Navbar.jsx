import React from 'react';
import styles from './Navbar.module.css';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className={`${styles.navbar} navbar navbar-expand-lg py-3`}>
      <div className="container">
        <NavLink className={`${styles.logo} navbar-brand text-white fw-bold fs-3`} to="/">
          START FRAMEWORK
        </NavLink>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-end" id="mainNav">
          <ul className="navbar-nav align-items-center gap-3">
            <li className="nav-item">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `nav-link fw-bold text-uppercase ${isActive ? styles.activeLink : 'text-white'}`
                }
              >
                About
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/portfolio"
                className={({ isActive }) =>
                  `nav-link fw-bold text-uppercase ${isActive ? styles.activeLink : 'text-white'}`
                }
              >
                Portfolio
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `nav-link fw-bold text-uppercase ${isActive ? styles.activeLink : 'text-white'}`
                }
              >
                Contact
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
