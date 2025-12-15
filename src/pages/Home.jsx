import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Premier Game Development
              <br />& Web3 Solutions Partner
            </h1>
            <p className="hero-subtitle">
              Leveraging 15 years of award-winning game creation and 7 years of
              blockchain expertise to build your next project
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-primary">
                Get in touch
              </Link>
              <Link to="/portfolio" className="btn btn-secondary">
                View Portfolio
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Key Message Section */}
      <section className="section key-message">
        <div className="container">
          <h2 className="section-title centered">
            15 Years of Game Development Excellence
            <br />7 Years of Blockchain Innovation
          </h2>
          <p className="section-subtitle centered">
            We Build the Future of Gaming
          </p>
        </div>
      </section>

      {/* Services Preview */}
      <section className="section services-preview">
        <div className="container">
          <h2 className="section-title">Our Core Services</h2>
          <p className="section-subtitle">
            Comprehensive game development and Web3 solutions tailored to your
            needs
          </p>

          <div className="grid grid-4">
            <div className="card service-card">
              <div className="service-icon">🎮</div>
              <h3>Web3 & Blockchain Games</h3>
              <p>
                7 years of blockchain expertise. ERC-1155, KAP20, and GameFi
                integration.
              </p>
              <Link to="/services#web3" className="learn-more">
                Learn More →
              </Link>
            </div>

            <div className="card service-card">
              <div className="service-icon">🚀</div>
              <h3>Full-Cycle Game Development</h3>
              <p>
                From concept to launch on Mobile, PC, and Console. Unity experts
                with 15 years of proven experience.
              </p>
              <Link to="/services#game-dev" className="learn-more">
                Learn More →
              </Link>
            </div>

            <div className="card service-card">
              <div className="service-icon">👥</div>
              <h3>Co-Development & Engineering</h3>
              <p>
                Senior engineering resources to augment your team. Expert in
                Unity, C#, and custom architectures.
              </p>
              <Link to="/services#co-dev" className="learn-more">
                Learn More →
              </Link>
            </div>

            <div className="card service-card">
              <div className="service-icon">🎪</div>
              <h3>Gamification Solutions</h3>
              <p>
                Transform user engagement with game mechanics and rewards. Web2
                and Web3 options with KUB Wallet integration.
              </p>
              <Link to="/services#gamification" className="learn-more">
                Learn More →
              </Link>
            </div>
          </div>

          <div className="centered" style={{ marginTop: "2rem" }}>
            <Link to="/services" className="btn btn-primary">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Portfolio Highlights */}
      <section className="section portfolio-preview">
        <div className="container">
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Award-winning games across multiple platforms
          </p>

          <div className="grid grid-2">
            <div className="card portfolio-card">
              <div className="portfolio-image">
                <img
                  src="https://x10interactive.com/img/morningmoon.jpg"
                  alt="Morning Moon Village"
                />
              </div>
              <div className="portfolio-badge">Web3 • RPG</div>
              <h3>Morning Moon Village</h3>
              <p>
                Fully 3D browser-based exploration and farming game with
                blockchain integration on Bitkub Chain. Seamless yield farming
                and NFT mechanics.
              </p>
              <div className="portfolio-tags">
                <span>WebGL</span>
                <span>Blockchain</span>
                <span>DeFi</span>
              </div>
            </div>

            <div className="card portfolio-card">
              <div className="portfolio-image">
                <img
                  src="https://x10interactive.com/img/somanyme.png"
                  alt="So Many Me"
                />
              </div>
              <div className="portfolio-badge">Puzzle Platformer</div>
              <h3>So Many Me</h3>
              <p>
                Unity Showcase Winner. 90%+ positive on Steam (Metascore 78).
                Physics-based puzzles with unique cloning mechanics.
              </p>
              <div className="portfolio-tags">
                <span>Unity</span>
                <span>Xbox One</span>
                <span>Steam</span>
              </div>
            </div>
          </div>

          <div className="centered" style={{ marginTop: "2rem" }}>
            <Link to="/portfolio" className="btn btn-primary">
              View Full Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="section tech-stack">
        <div className="container">
          <h2 className="section-title centered">Our Technology Stack</h2>

          <div className="grid grid-2" style={{ marginTop: "3rem" }}>
            <div className="tech-category">
              <h3>🎯 Game Engines & Platforms</h3>
              <ul>
                <li>
                  <strong>Unity</strong> (Expert Level)
                </li>
                <li>
                  <strong>WebGL</strong> (Custom/Unity)
                </li>
                <li>
                  <strong>Platforms:</strong> PC, Xbox, PlayStation, Switch,
                  iOS, Android, Web
                </li>
              </ul>
            </div>

            <div className="tech-category">
              <h3>⛓️ Blockchain & Web3</h3>
              <ul>
                <li>
                  <strong>Chains:</strong> Bitkub Chain, Ethereum, BSC, Polygon,
                  Arbitrum
                </li>
                <li>
                  <strong>Standards:</strong> ERC-20, ERC-721, ERC-1155, KAP20
                </li>
                <li>
                  <strong>Infrastructure:</strong> Self-hosted RPCs, Alchemy
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-box">
            <h2>Ready to Build Your Next Project?</h2>
            <p>
              Let's discuss how our 15 years of experience can bring your vision
              to life
            </p>
            <Link to="/contact" className="btn btn-primary large-btn">
              Get Started
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
