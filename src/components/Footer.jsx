import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>X10 / Extends Interactive</h3>
            <p>
              15 Years of Game Development Excellence
              <br />7 Years of Blockchain Innovation
            </p>
            <p className="location">📍 Bangkok, Thailand</p>
          </div>

          <div className="footer-section">
            <h4>Services</h4>
            <ul>
              <li>
                <Link to="/services#web3">Web3 & Blockchain</Link>
              </li>
              <li>
                <Link to="/services#game-dev">Full-Cycle Game Dev</Link>
              </li>
              <li>
                <Link to="/services#co-dev">Co-Development</Link>
              </li>
              <li>
                <Link to="/services#liveops">LiveOps & Economy</Link>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Company</h4>
            <ul>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/portfolio">Portfolio</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Connect</h4>
            <p>Email: contact@x10studio.com</p>
            <p>Available for all time zones</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; {new Date().getFullYear()} Extends Interactive Co., Ltd. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
