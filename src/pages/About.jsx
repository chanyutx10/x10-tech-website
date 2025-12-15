import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-page">
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <h1>About X10 / Extends Interactive</h1>
          <p>15 Years of Excellence in Game Development and Innovation</p>
        </div>
      </section>

      {/* Company Story */}
      <section className="section company-story">
        <div className="container">
          <div className="story-content">
            <h2 className="section-title">Our Story</h2>
            <p className="lead">
              Founded around 2010, Extends Interactive Co., Ltd. (X10) has been
              at the forefront of game development innovation for over 15 years.
            </p>

            <div className="story-grid">
              <div className="story-point">
                <div className="story-icon">🎮</div>
                <h3>Game Development Pioneers</h3>
                <p>
                  With 15 years of experience, we've created award-winning games
                  across PC, console, mobile, and web platforms. From hardcore
                  action platformers to innovative puzzle games, we've mastered
                  the art of engaging gameplay.
                </p>
              </div>

              <div className="story-point">
                <div className="story-icon">⛓️</div>
                <h3>Blockchain Early Adopters</h3>
                <p>
                  We embraced blockchain technology 6-7 years ago, becoming
                  early pioneers in Web3 gaming. Our Morning Moon Village has
                  maintained 5 years of live service with zero exploits, proving
                  our commitment to security and quality.
                </p>
              </div>

              <div className="story-point">
                <div className="story-icon">🏆</div>
                <h3>Industry Leadership</h3>
                <p>
                  Our CEO is the former president of the Thai Game Association.
                  Our team serves as tech advisors to game development companies
                  and participates as referees in industry competitions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section values-section">
        <div className="container">
          <h2 className="section-title centered">Our Core Values</h2>

          <div className="grid grid-3">
            <div className="card value-card">
              <div className="value-icon">🎯</div>
              <h3>Independence</h3>
              <p>
                We maintain creative and technical independence, allowing us to
                make the best decisions for each project without external
                constraints.
              </p>
            </div>

            <div className="card value-card">
              <div className="value-icon">⭐</div>
              <h3>Quality</h3>
              <p>
                From Unity Showcase awards to 90%+ Steam ratings, quality isn't
                just a goal—it's our standard. Every line of code, every asset
                matters.
              </p>
            </div>

            <div className="card value-card">
              <div className="value-icon">🚀</div>
              <h3>Innovation</h3>
              <p>
                Whether pioneering WebGL 3D games or implementing cutting-edge
                blockchain solutions, we constantly push the boundaries of
                what's possible.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team & Expertise */}
      <section className="section team-section">
        <div className="container">
          <h2 className="section-title">Our Team</h2>
          <p className="section-subtitle">
            Experienced professionals delivering world-class results
          </p>

          <div className="grid grid-2">
            <div className="team-highlight">
              <h3>🇹🇭 Bangkok-Based Excellence</h3>
              <p>
                Located in Bangkok, Thailand, we offer a unique combination of:
              </p>
              <ul>
                <li>Cost-effective, high-quality development</li>
                <li>Stable, experienced team presence</li>
                <li>Flexibility to work across all time zones</li>
                <li>English-proficient communication</li>
              </ul>
            </div>

            <div className="team-highlight">
              <h3>👨‍💻 Senior Engineering Talent</h3>
              <p>Our team consists of:</p>
              <ul>
                <li>Unity and C# experts with 15+ years experience</li>
                <li>Blockchain engineers with 7 years in production</li>
                <li>Technical artists specializing in optimization</li>
                <li>Senior project managers who adapt to any workflow</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Process & Philosophy */}
      <section className="section philosophy-section">
        <div className="container">
          <h2 className="section-title centered">Our Development Philosophy</h2>

          <div className="philosophy-content">
            <div className="philosophy-item">
              <h3>🔄 Adaptive Methodology</h3>
              <p>
                We use flexible sprint management internally (weekly basis), but
                we adapt seamlessly to your existing processes. Whether you use
                Agile, Scrum, or waterfall, we integrate smoothly.
              </p>
            </div>

            <div className="philosophy-item">
              <h3>🧪 Developers Own the Test</h3>
              <p>
                We believe developers should own their code quality. Supported
                by a dedicated QA team (1-2 specialists), we ensure robust
                testing throughout development, not just at the end.
              </p>
            </div>

            <div className="philosophy-item">
              <h3>🤝 Client-Centric Tools</h3>
              <p>
                We're tool-agnostic and client-adaptable. Whether you use Jira,
                Trello, Slack, Microsoft Teams, or other platforms, we meet you
                where you are.
              </p>
            </div>

            <div className="philosophy-item">
              <h3>📜 Clear IP Ownership</h3>
              <p>
                Standard work-for-hire: you own the IP. No surprises, no
                complications. Your project, your intellectual property.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications & Partnerships */}
      <section className="section certifications-section">
        <div className="container">
          <h2 className="section-title">Platform Experience</h2>
          <p className="section-subtitle">
            Console certification expertise without the overhead
          </p>

          <div className="cert-content">
            <p className="cert-text">
              While we've developed games for Xbox, PlayStation, and other
              consoles using our publishers' developer licenses, we've
              successfully navigated the strict certification and lot check
              processes multiple times. This means you get console development
              expertise without needing to provide additional credentials.
            </p>

            <div className="platform-logos">
              <div className="platform-badge">Xbox</div>
              <div className="platform-badge">PlayStation</div>
              <div className="platform-badge">Nintendo Switch</div>
              <div className="platform-badge">Steam</div>
              <div className="platform-badge">Mobile (iOS/Android)</div>
              <div className="platform-badge">Web (WebGL)</div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section timeline-section">
        <div className="container">
          <h2 className="section-title centered">Our Journey</h2>

          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-year">~2010</div>
              <div className="timeline-content">
                <h3>Company Founded</h3>
                <p>
                  Extends Interactive Co., Ltd. established with a vision to
                  create innovative games
                </p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-year">2010s</div>
              <div className="timeline-content">
                <h3>Console Success</h3>
                <p>
                  Released A.R.E.S. and So Many Me to critical acclaim, winning
                  Unity Showcase award
                </p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-year">2018-19</div>
              <div className="timeline-content">
                <h3>Web3 Pioneer</h3>
                <p>
                  Early adoption of blockchain technology, beginning our journey
                  into Web3 gaming
                </p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-year">2020</div>
              <div className="timeline-content">
                <h3>Morning Moon Launch</h3>
                <p>
                  Launched Morning Moon Village on Bitkub Chain, our flagship
                  Web3 game
                </p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-year">2025</div>
              <div className="timeline-content">
                <h3>Expansion & B2B Focus</h3>
                <p>
                  Expanding services to offer comprehensive B2B game development
                  and Web3 solutions
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-box">
            <h2>Ready to Work Together?</h2>
            <p>
              Let's discuss how our experience and values align with your
              project goals
            </p>
            <a href="/contact" className="btn btn-primary large-btn">
              Get in Touch
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
