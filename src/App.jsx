
import './App.css'
import MapSection from "./mapSection.jsx";
import SOSSection from './SOSSection'

function App() {
  return (
    <div className="app">

      {/* Navigation Bar */}
      <nav className="navbar">
        <h2 className="logo">Safe<span>Step.</span></h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#route">Safe Route</a>
          <a href="#safety">Safety Tips</a>
          <a href="#about">About Us</a>
        </div>

        <a href="#sos" className="nav-button">
          Emergency SOS
        </a>
      </nav>

      {/* Hero Section */}
      <section className="hero-section" id="home">
        <div className="hero-content">
          <p className="tagline">YOUR SAFETY, OUR PRIORITY</p>

          <h1>
            Move Freely.<br />
            Travel <span>Safely.</span>
          </h1>

          <p className="hero-description">
            Your trusted companion for safer journeys.
            Discover safer routes, access emergency support
            and stay informed wherever you go.
          </p>

          <div className="hero-buttons">
            <a href="#features" className="primary-btn">
              Explore Features →
            </a>

            <a href="tel:112" className="secondary-btn">
              Emergency Help
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="safety-card">
            <div className="shield">🛡️</div>
            <h2>Your Safety Matters</h2>
            <p>Every journey deserves peace of mind.</p>
            <div className="status">● Safety First</div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section" id="features">
        <div className="section-heading">
          <p>WHAT WE OFFER</p>
          <h2>Safety at Every Step</h2>
          <span>
            Three powerful features designed to support safer journeys.
          </span>
        </div>

        <div className="feature-container">

          <div className="feature-card">
            <div className="feature-icon">📍</div>
            <h3>Safest Route</h3>
            <p>
              Explore routes using available safety indicators
              such as street lighting, reported incidents and
              nearby public places.
            </p>
            <a href="#route">Explore Route →</a>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🚨</div>
            <h3>Emergency SOS</h3>
            <p>
              Access emergency contacts and essential support
              information whenever needed.
            </p>
            <a href="#sos">Get Help →</a>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🛡️</div>
            <h3>Community Reporting</h3>
            <p>
              Share local safety concerns and help others
              stay informed about their surroundings.
            </p>
            <a href="#community">Learn More →</a>
          </div>

        </div>
      </section>

      {/* Safe Route */}
      <section className="route-section" id="route">
        <MapSection />
      </section>

      {/* Emergency SOS */}
      <SOSSection />

      {/* Community Reporting */}
      <section className="info-section" id="community">
        <h2>Your Voice Can Help Others</h2>
        <p>
          Share safety concerns and contribute useful
          information about your local surroundings.
        </p>
      </section>

      {/* Safety Tips */}
      <section className="info-section" id="safety">
        <h2>Stay Alert. Stay Safe.</h2>
        <p>
          Plan your journey, keep trusted contacts informed
          and use verified emergency services when necessary.
        </p>
      </section>

      {/* Meet Our Team */}
      <section className="team-section" id="team">
        <div className="section-heading">
          <p>THE PEOPLE BEHIND SAFESTEP</p>
          <h2>Meet Our Team</h2>
          <span>
            Together, we are working towards safer journeys.
          </span>
        </div>

        <div className="team-container">

          <div className="team-card">
            <div className="team-avatar">HS</div>
            <h3>Hariom Shrivastava</h3>
            <p>Team Member</p>
          </div>

          <div className="team-card">
            <div className="team-avatar">RC</div>
            <h3>Rajvee Chouhan</h3>
            <p>Team Member</p>
          </div>

          <div className="team-card">
            <div className="team-avatar">LP</div>
            <h3>Lucky Patel</h3>
            <p>Team Member</p>
          </div>

          <div className="team-card">
            <div className="team-avatar">SG</div>
            <h3>Saransh Gupta</h3>
            <p>Team Member</p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer id="about">
        <h2>SafeStep.</h2>
        <p>Building a safer tomorrow, one journey at a time.</p>
        <p>Developed by Team Tech Titans</p>
        <p>© 2026 SafeStep | All Rights Reserved</p>
      </footer>

    </div>
  )
}

export default App
