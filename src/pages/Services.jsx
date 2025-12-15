import React from "react";
import { Link } from "react-router-dom";
import "./Services.css";

const Services = () => {
  React.useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.replace("#", "");
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, []);

  return (
    <div className="services-page">
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <h1>Our Services</h1>
          <p>
            Comprehensive game development and Web3 solutions from concept to
            launch
          </p>
        </div>
      </section>

      {/* Web3 & Blockchain */}
      <section id="web3" className="section service-detail">
        <div className="container">
          <div className="service-header">
            <span className="service-badge">🎮 Web3 & Blockchain</span>
            <h2>Web3 & Blockchain Game Development</h2>
            <p className="lead">
              7 years of blockchain expertise with proven live service
              experience
            </p>
          </div>

          <div className="grid grid-2">
            <div className="feature-box">
              <h3>🎯 Game-First Approach</h3>
              <p>
                We build fun games that happen to use blockchain, not just
                financial tools.
              </p>
            </div>

            <div className="feature-box">
              <h3>⛓️ Deep Expertise</h3>
              <p>
                6-7 years of experience specializing in EVM-compatible chains
                and Bitkub Chain.
              </p>
            </div>

            <div className="feature-box">
              <h3>🛡️ Security First</h3>
              <p>
                5 years of proven live service experience. We partner with chain
                developers for rigorous code reviews and audits.
              </p>
            </div>

            <div className="feature-box">
              <h3>📝 Smart Contract Development</h3>
              <p>
                Custom smart contract design and deployment. Secure, audited,
                and optimized for production environments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Cycle Game Development */}
      <section id="game-dev" className="section service-detail alt-bg">
        <div className="container">
          <div className="service-header">
            <span className="service-badge">🚀 Game Development</span>
            <h2>Full-Cycle Game Development</h2>
            <p className="lead">
              From concept to launch on Mobile, PC, and Console
            </p>
          </div>

          <div className="process-steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Concept & Design</h3>
              <p>
                Game design documentation, mechanics prototyping, and art
                direction
              </p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Development</h3>
              <p>
                Core gameplay implementation, engine optimization, and system
                architecture
              </p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Polish & QA</h3>
              <p>
                Comprehensive testing, performance optimization, and bug fixing
              </p>
            </div>
            <div className="step">
              <div className="step-number">4</div>
              <h3>Launch & Support</h3>
              <p>
                Platform submission, launch support, and post-launch updates
              </p>
            </div>
          </div>

          <div className="platforms">
            <h3>Platform Expertise</h3>
            <div className="platform-grid">
              <div className="platform-item">
                <strong>Mobile</strong>
                <p>iOS & Android</p>
              </div>
              <div className="platform-item">
                <strong>PC</strong>
                <p>Steam</p>
              </div>
              <div className="platform-item">
                <strong>Console</strong>
                <p>Xbox, PlayStation, Switch</p>
              </div>
              <div className="platform-item">
                <strong>Web</strong>
                <p>WebGL, Browser-based 3D</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Co-Development */}
      <section id="co-dev" className="section service-detail">
        <div className="container">
          <div className="service-header">
            <span className="service-badge">👥 Co-Development</span>
            <h2>Co-Development & Engineering</h2>
            <p className="lead">
              Senior engineering resources to augment your team
            </p>
          </div>

          <div className="grid grid-2">
            <div>
              <h3>What We Offer</h3>
              <ul className="checklist">
                <li>✓ Unity & C# experts with 15 years of experience</li>
                <li>✓ Game optimization and performance tuning expertise</li>
                <li>✓ Backend development and server architecture</li>
                <li>✓ Seamless integration with your existing team</li>
                <li>
                  ✓ Flexible engagement models (Project-Based, Dedicated Team,
                  Co-Dev, Staff Augmentation)
                </li>
              </ul>
            </div>
            <div>
              <h3>Proven Track Record</h3>
              <p>
                Our team has successfully partnered with major studios on
                various projects, handling backend development and technical
                implementation.
              </p>
              <p className="highlight-box">
                "We adapt our processes to match your team's workflow, ensuring
                smooth collaboration"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LiveOps & Economy */}
      <section id="liveops" className="section service-detail alt-bg">
        <div className="container">
          <div className="service-header">
            <span className="service-badge">📊 LiveOps</span>
            <h2>LiveOps & Economy Design</h2>
            <p className="lead">
              Managing free-to-play economies and long-term player retention
            </p>
          </div>

          <div className="grid grid-3">
            <div className="feature-box">
              <h3>Economy Design</h3>
              <p>
                Balanced in-game economies for F2P and premium models. Proven
                experience with gacha systems and virtual currencies.
              </p>
            </div>
            <div className="feature-box">
              <h3>Event Management</h3>
              <p>
                Seasonal events, limited-time campaigns, and multiplayer
                tournaments to drive engagement.
              </p>
            </div>
            <div className="feature-box">
              <h3>Analytics & Optimization</h3>
              <p>
                Data-driven decision making to improve retention, monetization,
                and player satisfaction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Art & Animation */}
      <section id="art" className="section service-detail">
        <div className="container">
          <div className="service-header">
            <span className="service-badge">🎨 Art & Animation</span>
            <h2>Art & Animation Services</h2>
            <p className="lead">
              High-quality 2D/3D assets and character design
            </p>
          </div>

          <div className="grid grid-2">
            <div className="feature-box">
              <h3>2D/3D Asset Creation</h3>
              <p>
                <strong>Tools:</strong> Maya, Blender, ZBrush, Adobe Creative
                Suite
              </p>
              <p>Character design, environment art, props, UI/UX assets</p>
            </div>
            <div className="feature-box">
              <h3>Technical Art</h3>
              <p>
                Shader optimization, VFX, animation pipelines, and mobile
                optimization from years of experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Porting & Optimization */}
      <section id="porting" className="section service-detail alt-bg">
        <div className="container">
          <div className="service-header">
            <span className="service-badge">⚡ Porting</span>
            <h2>Porting & Optimization</h2>
            <p className="lead">
              Bringing games to new platforms with performance optimization
            </p>
          </div>

          <div className="grid grid-2">
            <div className="porting-box">
              <h3>Platform Porting</h3>
              <ul className="checklist">
                <li>✓ Mobile to PC/Console</li>
                <li>✓ PC to Console (Xbox, PlayStation)</li>
                <li>✓ Native to WebGL</li>
                <li>✓ Cross-platform optimization</li>
              </ul>
            </div>
            <div className="porting-box">
              <h3>Performance Optimization</h3>
              <ul className="checklist">
                <li>✓ Lower-end device optimization</li>
                <li>✓ Memory management and profiling</li>
                <li>✓ Rendering pipeline optimization</li>
                <li>✓ Load time reduction</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Gamification */}
      <section id="gamification" className="section service-detail alt-bg">
        <div className="container">
          <div className="service-header">
            <span className="service-badge">🎪 Gamification</span>
            <h2>Gamification Solutions</h2>
            <p className="lead">
              Transform user engagement with game mechanics and rewards systems
            </p>
          </div>

          <div className="grid grid-2">
            <div>
              <h3>🌐 Web2 Gamification</h3>
              <p>
                Integrate game mechanics into social platforms and traditional
                apps. Drive engagement, loyalty, and user retention through
                proven gamification strategies.
              </p>
              <ul className="checklist">
                <li>
                  ✓ Platform Integration (social platforms, messaging apps)
                </li>
                <li>✓ Point & Reward Systems</li>
                <li>✓ Leaderboards & Competitions</li>
                <li>✓ Progress Tracking & Achievements</li>
                <li>✓ User Engagement Analytics</li>
              </ul>
            </div>

            <div>
              <h3>⛓️ Web3 Gamification</h3>
              <p>
                Leverage blockchain for transparent, tokenized rewards. Users
                gain actual ownership of digital assets while enjoying engaging
                game mechanics.
              </p>
              <ul className="checklist">
                <li>✓ KUB Wallet Integration on Bitkub Chain</li>
                <li>✓ Tokenized Rewards & NFT Systems</li>
                <li>✓ User Onboarding & Security</li>
                <li>✓ DeFi & Yield Opportunities</li>
                <li>✓ Cross-Platform Token Economics</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="section engagement-models">
        <div className="container">
          <h2 className="section-title centered">Engagement Models</h2>
          <p className="section-subtitle centered">
            Flexible options to match your project needs
          </p>

          <div className="grid grid-2">
            <div className="card engagement-card">
              <h3>1. Project-Based</h3>
              <p>Fixed scope and price for well-defined projects</p>
            </div>
            <div className="card engagement-card">
              <h3>2. Dedicated Team</h3>
              <p>
                A full squad managed by X10 working long-term for your project
              </p>
            </div>
            <div className="card engagement-card">
              <h3>3. Co-Development</h3>
              <p>Shared responsibility with seamless team integration</p>
            </div>
            <div className="card engagement-card">
              <h3>4. Staff Augmentation</h3>
              <p>Senior developers joining your existing team</p>
            </div>
          </div>

          <div className="process-info">
            <h3>Our Process</h3>
            <p>
              <strong>Methodology:</strong> Flexible sprint management (weekly
              basis) adaptable to your workflow
            </p>
            <p>
              <strong>Tools:</strong> Jira, Trello, Slack, Microsoft Teams
              (client-adaptable)
            </p>
            <p>
              <strong>Version Control:</strong> Git
            </p>
            <p>
              <strong>QA Philosophy:</strong> "Developers own the test,"
              supported by dedicated QA team
            </p>
            <p>
              <strong>IP Ownership:</strong> Work-for-hire standard (Client owns
              IP)
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-box">
            <h2>Ready to Start Your Project?</h2>
            <p>Let's discuss how we can help bring your vision to life</p>
            <Link to="/contact" className="btn btn-primary large-btn">
              Get in touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
