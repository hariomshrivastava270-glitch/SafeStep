
import './App.css'
import MapSection from './mapsection'

function App() {
  return (
    <div className="app">
      <MapSection />

      {/* Navigation Bar */}
      <nav className="navbar">
        <h2 className="logo">Safe<span>Step.</span></h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#safety">Safety Tips</a>
          <a href="#about">About Us</a>
        </div>

        <a href="tel:112" className="nav-button">
          Emergency 112
        </a>
      </nav>

      {/* Hero Section */}
      <section className="hero-section" id="home">
        <div className="hero-content">
          <p className="tagline">
            YOUR SAFETY, OUR PRIORITY
          </p>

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

      {/* Features Section */}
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
              Find routes based on available safety indicators
              such as street lighting, reported incidents and
              nearby public places.
            </p>
            <a href="#route">Explore Route →</a>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🚨</div>
            <h3>Emergency SOS</h3>
            <p>
              Get quick access to emergency contacts and
              essential support information when needed.
            </p>
            <a href="#sos">Get Help →</a>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🛡️</div>
            <h3>Safety Awareness</h3>
            <p>
              Learn important safety practices, useful
              emergency numbers and precautionary measures.
            </p>
            <a href="#safety">Learn More →</a>
          </div>

        </div>
      </section>

      {/* Route Section */}
      <section className="info-section" id="route">
        <h2>Choose a Safer Journey</h2>
        <p>
          Our planned route feature will analyse available
          safety-related information to help users make
          informed travel decisions.
        </p>
        <button className="primary-btn">
          Coming Soon
        </button>
      </section>

      {/* Emergency Section */}
      <section className="emergency-section" id="sos">
        <h2>Need Emergency Assistance?</h2>
        <p>
          In India, dial 112 for emergency assistance.
        </p>
        <a href="tel:112" className="emergency-btn">
          Call Emergency 112
        </a>
      </section>

      {/* Safety Tips */}
      <section className="info-section" id="safety">
        <h2>Stay Alert. Stay Safe.</h2>
        <p>
          Plan your journey, keep trusted contacts informed
          and use verified emergency services when necessary.
        </p>
      </section>

      {/* Footer */}
      <footer id="about">
        <h2>SafeStep.</h2>
        <p>Building a safer tomorrow, one journey at a time.</p>
        <p>© 2026 SafeStep | Team Tech Titans</p>
      </footer>

    </div>
  )
}

export default App
