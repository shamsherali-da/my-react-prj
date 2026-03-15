import React from "react";
import "./LandingPage.css"; // create a CSS file for styling

const App = () => {
  return (
    <div className="landing-container">
      {/* Hero Section */}
      <header className="hero">
        <h1>AI Automation Solutions</h1>
        <p>Streamline workflows, boost productivity, and design smarter systems.</p>
        <button className="cta-btn">Get Started</button>
      </header>

      {/* Features Section */}
      <section className="features">
        <h2>Why Choose Us?</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <h3>⚡ Fast Automation</h3>
            <p>Automate repetitive tasks with cutting-edge AI workflows.</p>
          </div>
          <div className="feature-card">
            <h3>🎨 Beautiful UI/UX</h3>
            <p>Crafted interfaces that balance design and functionality.</p>
          </div>
          <div className="feature-card">
            <h3>🔗 Seamless Integration</h3>
            <p>Connect with tools like Zapier, n8n, and WordPress effortlessly.</p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta">
        <h2>Ready to Automate?</h2>
        <p>Join businesses transforming their workflows with AI.</p>
        <button className="cta-btn">Contact Us</button>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 AI Automation | Designed by Shamsher Ali</p>
      </footer>
    </div>
  );
};

export default App;
