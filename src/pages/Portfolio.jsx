import React from "react";
import "./Portfolio.css";

const Portfolio = () => {
  // Feature flag: set to false to hide tech stack filter
  const SHOW_TECH_FILTER = true;

  const [selectedTechs, setSelectedTechs] = React.useState([]);

  const projects = [
    {
      title: "Morning Moon Village",
      type: "Web3 • RPG",
      image: "https://x10interactive.com/img/morningmoon.jpg",
      challenge:
        "Create a fully 3D exploration and farming game that runs directly in a web browser with blockchain integration.",
      solution:
        "Built a high-performance WebGL engine on the Bitkub Chain. Seamlessly integrated yield farming and NFT mechanics into a fun, 'game-first' RPG loop.",
      expertise: [
        "WebGL",
        "Blockchain/DeFi",
        "Economy Design",
        "Browser Optimization",
      ],
      highlights: [
        "5 years live service",
        "Bitkub Chain integration",
        "Production-ready security",
      ],
      techStack: [
        "Unity",
        "WebGL",
        "C#",
        "Solidity",
        "Bitkub Chain (KAP20)",
        "Custom Indexing",
        "Web3.js",
      ],
    },
    {
      title: "So Many Me",
      type: "Puzzle Platformer",
      image: "https://x10interactive.com/img/somanyme.png",
      challenge:
        "Design intricate, physics-based puzzles with a unique cloning mechanic that scales in difficulty without frustrating players.",
      solution:
        "Developed a highly polished Unity-based engine with precise physics. Recognized by Unity (Showcase Winner) and praised for its 'charming' aesthetic and 'perfect' difficulty curve.",
      expertise: [
        "Unity Engine",
        "Advanced Physics",
        "Level Design",
        "Console Development",
      ],
      highlights: [
        "Unity Showcase Winner",
        "90%+ Positive on Steam",
        "Metascore 78",
        "Xbox One",
      ],
      techStack: [
        "Unity",
        "C#",
        "Xbox One SDK",
        "Steam SDK",
        "Physics Engine",
        "[Platform: Add other tech]",
      ],
    },
    {
      title: "A.R.E.S. Extinction Agenda",
      type: "Action Platformer",
      image: "https://x10interactive.com/img/ares.jpg",
      challenge:
        "Deliver a hardcore, console-quality 2.5D action game with cinematic flair on limited hardware.",
      solution:
        "Mastered the 2.5D art pipeline, blending 3D assets on a 2D plane for deep visual impact. Delivered tight, responsive combat controls praised by hardcore fans.",
      expertise: [
        "Action Combat Mechanics",
        "Console Certification",
        "2.5D Art Pipeline",
        "Xbox Live Arcade",
      ],
      highlights: [
        "Xbox Live Arcade",
        "Console-quality 2.5D",
        "Hardcore action",
      ],
      techStack: [
        "[Platform: Add engine]",
        "C++",
        "Xbox 360 SDK",
        "2.5D Rendering Pipeline",
        "[Platform: Add other tech]",
      ],
    },
    {
      title: "Pandora Hunter",
      type: "Competitive Board Game • RPG",
      image: "https://x10interactive.com/img/pandora.jpg",
      challenge:
        "Combine board game luck with RPG strategy in a synchronous online multiplayer environment.",
      solution:
        "Built a robust multiplayer networking backend to handle real-time turns and events. Implemented a LiveOps strategy with character gacha and seasonal events.",
      expertise: [
        "Multiplayer Networking",
        "Mobile LiveOps",
        "Social Game Mechanics",
        "Gacha Systems",
      ],
      highlights: [
        "Real-time multiplayer",
        "LiveOps events",
        "Gacha mechanics",
      ],
      techStack: [
        "[Platform: Add engine - likely Unity]",
        "C#",
        "Custom Networking Backend",
        "iOS/Android SDK",
        "LiveOps System",
        "[Platform: Add database/backend tech]",
      ],
    },
    {
      title: "Jigsaw Mansion",
      type: "Casual Puzzle",
      image: "https://x10interactive.com/img/panthera.jpg",
      challenge:
        "Replicate the tactile feel of real jigsaw puzzles on a touch screen.",
      solution:
        "Engineered advanced touch physics and multi-touch rotation for a realistic 'snap' feel.",
      expertise: [
        "Touch UI/UX",
        "Casual Market Appeal",
        "Physics Simulation",
        "Mobile Optimization",
      ],
      highlights: [
        "Advanced touch physics",
        "Realistic puzzle feel",
        "Mobile optimized",
      ],
      techStack: [
        "[Platform: Add engine - likely Unity]",
        "C#",
        "iOS/Android SDK",
        "Touch Physics System",
        "[Platform: Add other tech]",
      ],
    },
  ];

  // Get all unique tech stacks (excluding placeholders)
  const allTechs = React.useMemo(() => {
    if (!SHOW_TECH_FILTER) return [];
    const techSet = new Set();
    projects.forEach((project) => {
      if (project.techStack) {
        project.techStack.forEach((tech) => {
          if (!tech.startsWith("[Platform:")) {
            techSet.add(tech);
          }
        });
      }
    });
    return Array.from(techSet).sort();
  }, [SHOW_TECH_FILTER]);

  // Filter projects based on selected technologies
  const filteredProjects = React.useMemo(() => {
    if (!SHOW_TECH_FILTER || selectedTechs.length === 0) {
      return projects;
    }
    return projects.filter((project) => {
      if (!project.techStack) return false;
      return selectedTechs.every((selectedTech) =>
        project.techStack.some((tech) => tech === selectedTech)
      );
    });
  }, [SHOW_TECH_FILTER, selectedTechs]);

  const toggleTech = (tech) => {
    setSelectedTechs((prev) =>
      prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech]
    );
  };

  const clearFilters = () => {
    setSelectedTechs([]);
  };

  return (
    <div className="portfolio-page">
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <h1>Our Portfolio</h1>
          <p>
            Award-winning games across multiple platforms showcasing 15 years of
            excellence
          </p>
        </div>
      </section>

      {/* Tech Stack Filter */}
      {SHOW_TECH_FILTER && (
        <section className="section tech-filter-section">
          <div className="container">
            <div className="filter-header">
              <h3>Filter by Technology</h3>
              {selectedTechs.length > 0 && (
                <button onClick={clearFilters} className="clear-filters-btn">
                  Clear Filters ({selectedTechs.length})
                </button>
              )}
            </div>
            <div className="tech-filter-grid">
              {allTechs.map((tech) => (
                <button
                  key={tech}
                  onClick={() => toggleTech(tech)}
                  className={`tech-filter-btn ${
                    selectedTechs.includes(tech) ? "active" : ""
                  }`}
                >
                  {tech}
                </button>
              ))}
            </div>
            {selectedTechs.length > 0 && (
              <div className="filter-results">
                Showing {filteredProjects.length} of {projects.length} projects
              </div>
            )}
          </div>
        </section>
      )}

      {/* Portfolio Grid */}
      <section className="section">
        <div className="container">
          {filteredProjects.length === 0 ? (
            <div className="no-results">
              <p>No projects match your selected technologies.</p>
              <button onClick={clearFilters} className="btn btn-primary">
                Clear Filters
              </button>
            </div>
          ) : (
            filteredProjects.map((project, index) => (
              <div
                key={index}
                className={`project-detail ${
                  index % 2 === 1 ? "alt-layout" : ""
                }`}
              >
                {project.image && (
                  <div className="project-image">
                    <img src={project.image} alt={project.title} />
                  </div>
                )}
                <div className="project-header">
                  <span className="project-badge">{project.type}</span>
                  <h2>{project.title}</h2>
                </div>

                <div className="project-content">
                  <div className="project-section">
                    <h3>The Challenge</h3>
                    <p>{project.challenge}</p>
                  </div>

                  <div className="project-section">
                    <h3>Our Solution</h3>
                    <p>{project.solution}</p>
                  </div>

                  <div className="project-section">
                    <h3>Expertise Demonstrated</h3>
                    <div className="expertise-tags">
                      {project.expertise.map((skill, i) => (
                        <span key={i} className="expertise-tag">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="project-section">
                    <h3>Highlights</h3>
                    <ul className="highlights-list">
                      {project.highlights.map((highlight, i) => (
                        <li key={i}>✓ {highlight}</li>
                      ))}
                    </ul>
                  </div>

                  {project.techStack && (
                    <div className="project-section">
                      <h3>Tech Stack</h3>
                      <div className="tech-stack-tags">
                        {project.techStack.map((tech, i) => (
                          <span
                            key={i}
                            className={`tech-tag ${
                              tech.startsWith("[Platform:")
                                ? "placeholder-tag"
                                : ""
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Other Work */}
      <section className="section other-work">
        <div className="container">
          <h2 className="section-title centered">Additional Experience</h2>
          <p className="section-subtitle centered">
            Confidential projects and industry contributions
          </p>

          <div className="grid grid-2">
            <div className="card work-card">
              <h3>🔒 NDA Projects</h3>
              <p className="work-type">Confidential Client Work</p>
              <p>
                We have successfully partnered with major studios on various
                projects under strict NDAs, providing backend development,
                technical implementation, and seamless team integration.
              </p>
            </div>

            <div className="card work-card">
              <h3>🎓 Industry Leadership</h3>
              <p className="work-type">Advisory & Education</p>
              <p>
                Our CEO is the former president of the Thai Game Association.
                Our staff serves as tech advisors and competition referees in
                the game development industry.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section portfolio-stats">
        <div className="container">
          <h2 className="section-title centered">By The Numbers</h2>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">15</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">5+</div>
              <div className="stat-label">Shipped Games</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">7</div>
              <div className="stat-label">Years Web3 Expertise</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">90%+</div>
              <div className="stat-label">Positive Reviews</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Placeholder */}
      <section className="section testimonials-section">
        <div className="container">
          <h2 className="section-title centered">What Players Say</h2>
          <p className="section-subtitle centered">
            Testimonials and community feedback coming soon
          </p>

          <div className="testimonial-placeholder">
            <p className="note">
              We have testimonials from our users and community-organized game
              events. These will be added to provide social proof of our game
              quality and community engagement.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-box">
            <h2>Want to Create Something Amazing?</h2>
            <p>Let's discuss your project and how our experience can help</p>
            <a href="/contact" className="btn btn-primary large-btn">
              Start a Conversation
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
