import React from "react";
import Header from "../Header/Header";
import "./Contact.css";

const Contact = () => {
  const contactInfo = [
    {
      title: "Customer Service",
      icon: "🎧",
      primary: "support@bestcars.com",
      description: "Get help with your vehicle purchase, warranty, or general inquiries"
    },
    {
      title: "National Advertising",
      icon: "📢", 
      primary: "NationalSales@bestcars.com",
      description: "Partnership opportunities and advertising inquiries"
    },
    {
      title: "Public Relations",
      icon: "📰",
      primary: "PR@bestcars.com", 
      description: "Media inquiries and press releases"
    },
    {
      title: "Corporate Offices",
      icon: "📞",
      primary: "312-611-1111",
      description: "Main corporate line for general business inquiries"
    }
  ];

  const dealerInfo = {
    title: "Become a Dealer Partner",
    icon: "🤝",
    primary: "Visit growwithbestcars.com",
    description: "Join our network of trusted dealers nationwide"
  };

  return (
    <div className="contact-page">
      <Header />
      <div className="contact-container">
        {/* Hero Section */}
        <div className="contact-hero">
          <div className="contact-hero-content">
            <h1 className="contact-title">Contact Us</h1>
            <p className="contact-subtitle">
              We're here to help you with all your automotive needs. 
              Get in touch with our professional team.
            </p>
          </div>
          <div className="contact-hero-image">
            <img src="/static/banner.png" alt="Car Dealership" />
          </div>
        </div>

        {/* Main Contact Section */}
        <div className="contact-main">
          <div className="contact-grid">
            {/* Contact Information Cards */}
            <div className="contact-cards">
              <h2 className="contact-section-title">Get In Touch</h2>
              {contactInfo.map((contact, index) => (
                <div key={index} className="contact-card">
                  <div className="contact-card-icon">
                    <span className="contact-icon">{contact.icon}</span>
                  </div>
                  <div className="contact-card-content">
                    <h3 className="contact-card-title">{contact.title}</h3>
                    <div className="contact-primary">
                      {contact.primary.includes('@') ? (
                        <a href={`mailto:${contact.primary}`} className="contact-link">
                          {contact.primary}
                        </a>
                      ) : contact.primary.includes('growwithbestcars') ? (
                        <a href={`https://${contact.primary.replace('Visit ', '')}`} 
                           className="contact-link" 
                           target="_blank" 
                           rel="noopener noreferrer">
                          {contact.primary}
                        </a>
                      ) : (
                        <a href={`tel:${contact.primary}`} className="contact-link">
                          {contact.primary}
                        </a>
                      )}
                    </div>
                    <p className="contact-description">{contact.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Support Center */}
            <div className="support-center">
              <div className="support-visual">
                <img src="/static/support.png" alt="Customer Support" />
              </div>
              <div className="support-info">
                <h2>24/7 Customer Support</h2>
                <p>Our dedicated support team is available around the clock to assist you with:</p>
                <ul className="support-features">
                  <li>🚗 Vehicle information and specifications</li>
                  <li>💰 Financing and payment options</li>
                  <li>🔧 Service and maintenance scheduling</li>
                  <li>📋 Warranty and insurance questions</li>
                  <li>📍 Dealership locations and hours</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Dealer Partnership Section */}
          <div className="dealer-partnership">
            <div className="partnership-content">
              <div className="partnership-icon">
                <span>{dealerInfo.icon}</span>
              </div>
              <div className="partnership-info">
                <h2 className="partnership-title">{dealerInfo.title}</h2>
                <p className="partnership-description">{dealerInfo.description}</p>
                <a href={`https://${dealerInfo.primary.replace('Visit ', '')}`} 
                   className="partnership-button"
                   target="_blank" 
                   rel="noopener noreferrer">
                  {dealerInfo.primary}
                </a>
              </div>
            </div>
          </div>

          {/* Quick Contact Form */}
          <div className="quick-contact">
            <h2 className="quick-contact-title">Quick Contact</h2>
            <p className="quick-contact-subtitle">
              Have a specific question? Send us a message and we'll get back to you within 24 hours.
            </p>
            <form className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input type="text" id="name" name="name" required />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" name="email" required />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <select id="subject" name="subject" required>
                  <option value="">Select a topic</option>
                  <option value="sales">Sales Inquiry</option>
                  <option value="service">Service & Maintenance</option>
                  <option value="financing">Financing Questions</option>
                  <option value="partnership">Dealer Partnership</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="5" 
                         placeholder="Tell us how we can help you..." required></textarea>
              </div>
              <button type="submit" className="submit-button">
                <span>Send Message</span>
                <span className="button-arrow">→</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;