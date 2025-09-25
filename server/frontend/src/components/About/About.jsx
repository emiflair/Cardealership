import React from "react";
import Header from "../Header/Header";
import "./About.css";

const About = () => {
  const teamMembers = [
    {
      name: "Amelia Hart",
      role: "General Manager",
      description: "Amelia leads daily operations and customer experience. With 12+ years in the auto industry, she's passionate about fair pricing, clear communication, and building long-term relationships.",
      email: "amelia.hart@bestcars.com",
      image: "/static/person1.png"
    },
    {
      name: "Luis Martinez", 
      role: "Head of Sales",
      description: "Luis helps customers match lifestyle and budget with the perfect vehicle. He specializes in trade-ins, financing options, and explaining features without the pressure.",
      email: "luis.martinez@bestcars.com",
      image: "/static/person2.png"
    },
    {
      name: "Priya Nair",
      role: "Service Director", 
      description: "Priya oversees our certified technicians and maintenance programs. From routine checks to complex repairs, her team keeps every car performing at its best with OEM parts and clear timelines.",
      email: "priya.nair@bestcars.com",
      image: "/static/person3.png"
    }
  ];

  return (
    <div className="about-page">
      <Header />
      <div className="about-container">
        {/* Hero Section */}
        <div className="about-hero">
          <div className="about-hero-content">
            <h1 className="about-title">About Us</h1>
            <div className="about-welcome">
              <span className="welcome-text">Welcome to</span>
              <span className="company-name">Best Cars</span>
            </div>
            <p className="about-description">
              Your trusted neighborhood dealership for quality new and pre-owned vehicles. 
              For over a decade we've helped drivers find the right car at the right price, 
              with transparent financing, certified inspections, and a service team that keeps you 
              safely on the road. We partner with leading lenders, offer extended warranties, 
              and provide 7-day exchange on eligible purchases.
            </p>
          </div>
        </div>

        {/* Team Section */}
        <div className="team-section">
          <h2 className="team-title">Meet Our Professional Team</h2>
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <div key={index} className="team-card">
                <div className="team-card-image">
                  <img src={member.image} alt={`${member.name} - ${member.role}`} />
                </div>
                <div className="team-card-content">
                  <div className="member-name-badge">
                    <h3 className="member-name">{member.name}</h3>
                  </div>
                  <p className="member-role">{member.role}</p>
                  <p className="member-description">{member.description}</p>
                  <a href={`mailto:${member.email}`} className="member-email">
                    <span className="email-icon">✉️</span>
                    {member.email}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Values Section */}
        <div className="values-section">
          <h2 className="values-title">Our Core Values</h2>
          <div className="values-grid">
            <div className="value-item">
              <div className="value-icon">🤝</div>
              <h3>Trust & Transparency</h3>
              <p>Fair pricing and honest communication in every interaction</p>
            </div>
            <div className="value-item">
              <div className="value-icon">⭐</div>
              <h3>Quality Assurance</h3>
              <p>Certified inspections and guaranteed quality on all vehicles</p>
            </div>
            <div className="value-item">
              <div className="value-icon">🛠️</div>
              <h3>Expert Service</h3>
              <p>Professional maintenance and repair with OEM parts</p>
            </div>
            <div className="value-item">
              <div className="value-icon">💎</div>
              <h3>Customer First</h3>
              <p>Your satisfaction is our top priority, always</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;