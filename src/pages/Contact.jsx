import React, { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    projectType: "",
    budget: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real implementation, this would send to a backend
    console.log("Form submitted:", formData);
    alert("Thank you for your inquiry! We will get back to you soon.");
  };

  return (
    <div className="contact-page">
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <h1>Get in Touch</h1>
          <p>
            Let's discuss your project and how we can help bring your vision to
            life
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section contact-content">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Form */}
            <div className="contact-form-wrapper">
              <h2>Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="company">Company</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Your company name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your.email@example.com"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="projectType">Project Type</label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                  >
                    <option value="">Select a project type</option>
                    <option value="web3">Web3 & Blockchain Game</option>
                    <option value="game-dev">
                      Full-Cycle Game Development
                    </option>
                    <option value="co-dev">Co-Development</option>
                    <option value="staff-aug">Staff Augmentation</option>
                    <option value="porting">Porting & Optimization</option>
                    <option value="liveops">LiveOps & Economy Design</option>
                    <option value="art">Art & Animation</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="budget">Budget Range</label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                  >
                    <option value="">Select budget range</option>
                    <option value="under-50k">Under $50,000</option>
                    <option value="50k-100k">$50,000 - $100,000</option>
                    <option value="100k-250k">$100,000 - $250,000</option>
                    <option value="250k-500k">$250,000 - $500,000</option>
                    <option value="500k-plus">$500,000+</option>
                    <option value="not-sure">Not sure yet</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Project Details *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    placeholder="Tell us about your project, timeline, and any specific requirements..."
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary submit-btn">
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="contact-info">
              <h2>Contact Information</h2>

              <div className="info-block">
                <div className="info-icon">📧</div>
                <div className="info-content">
                  <h3>Email</h3>
                  <p>contact@x10games.com</p>
                </div>
              </div>

              <div className="info-block">
                <div className="info-icon">📍</div>
                <div className="info-content">
                  <h3>Location</h3>
                  <p>Bangkok, Thailand</p>
                  <p className="info-detail">
                    Cost-effective, high-quality development with stable team
                    presence
                  </p>
                </div>
              </div>

              <div className="info-block">
                <div className="info-icon">🌍</div>
                <div className="info-content">
                  <h3>Time Zones</h3>
                  <p>Flexible - All time zones accepted</p>
                  <p className="info-detail">
                    We adapt our schedule to ensure smooth collaboration
                  </p>
                </div>
              </div>

              <div className="info-block">
                <div className="info-icon">💼</div>
                <div className="info-content">
                  <h3>Business Hours</h3>
                  <p>Monday - Friday</p>
                  <p className="info-detail">Response within 24 hours</p>
                </div>
              </div>

              <div className="expertise-highlight">
                <h3>Why Choose X10?</h3>
                <ul>
                  <li>✓ 15 years of game development experience</li>
                  <li>✓ 7 years of Web3 & blockchain expertise</li>
                  <li>✓ 5 years of proven live service experience</li>
                  <li>✓ Award-winning portfolio</li>
                  <li>✓ Senior engineering team</li>
                  <li>✓ Flexible engagement models</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section faq-section">
        <div className="container">
          <h2 className="section-title centered">Frequently Asked Questions</h2>

          <div className="faq-grid">
            <div className="faq-item">
              <h3>What is your typical project timeline?</h3>
              <p>
                Project timelines vary based on scope and complexity. A simple
                mobile game might take 6-9 months, while a full Web3 game could
                take 12-18 months. We provide detailed timelines during the
                planning phase.
              </p>
            </div>

            <div className="faq-item">
              <h3>Do you sign NDAs?</h3>
              <p>
                Yes, we're happy to sign NDAs before discussing your project
                details. Confidentiality is a standard part of our business
                practice.
              </p>
            </div>

            <div className="faq-item">
              <h3>What engagement model do you recommend?</h3>
              <p>
                For well-defined projects, we prefer Project-Based contracts.
                For ongoing work or uncertain scope, Dedicated Team or
                Co-Development models work best. We'll help you choose during
                our initial consultation.
              </p>
            </div>

            <div className="faq-item">
              <h3>Can you work with our existing team?</h3>
              <p>
                Absolutely! We have extensive experience in co-development and
                staff augmentation. We adapt to your tools, processes, and
                communication style seamlessly.
              </p>
            </div>

            <div className="faq-item">
              <h3>What platforms do you develop for?</h3>
              <p>
                We develop for PC (Steam, Epic), Console (Xbox, PlayStation,
                Switch), Mobile (iOS, Android), and Web (WebGL). We also have
                deep expertise in blockchain integration.
              </p>
            </div>

            <div className="faq-item">
              <h3>How do you ensure code quality and security?</h3>
              <p>
                We follow "Developers own the test" philosophy, supported by
                dedicated QA. For blockchain projects, we partner with chain
                developers for code reviews and maintain rigorous security
                standards with 5 years of proven live service.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
