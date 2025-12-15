import React from "react";
import "./Contact.css";

const Contact = () => {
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
              <h2>Let's Start a Conversation</h2>

              {/* Quick Contact Options */}
              <div className="quick-contact">
                <p className="quick-contact-label">Reach us instantly via:</p>
                <div className="quick-contact-buttons">
                  <a
                    href="mailto:contact@x10studio.com"
                    className="quick-btn email-btn"
                  >
                    <span className="quick-icon">📧</span>
                    <span>Email</span>
                  </a>
                  <a
                    href="https://line.me/ti/p/~@x10studio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="quick-btn line-btn"
                  >
                    <span className="quick-icon">💬</span>
                    <span>LINE</span>
                  </a>
                  <a
                    href="https://t.me/x10studio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="quick-btn telegram-btn"
                  >
                    <span className="quick-icon">✈️</span>
                    <span>Telegram</span>
                  </a>
                </div>
              </div>

              <div className="contact-divider">
                <span>or schedule a meeting</span>
              </div>

              {/* Calendly Popup Link */}
              <a
                href="https://calendly.com/admin-x10/30min"
                className="btn btn-primary calendly-popup"
                style={{ display: "inline-block", marginTop: "1rem" }}
              >
                📅 Book a Meeting with Calendly
              </a>
            </div>

            {/* Contact Info */}
            <div className="contact-info">
              <h2>Contact Information</h2>

              <div className="info-block">
                <div className="info-icon">📧</div>
                <div className="info-content">
                  <h3>Email</h3>
                  <p>contact@x10studio.com</p>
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
