import "./Hero.css";

function Hero({ setPage }) {
  return (
    <main className="hero">
      <div className="hero-bg">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>

      <div className="hero-content">
        <div className="hero-badge">✨ 100% Useless. 100% Fascinating.</div>
        <h1 className="hero-title">
          Discover <span className="highlight">Random Facts</span>
          <br /> You Never Knew You Needed
        </h1>
        <p className="hero-desc">
          Dive into a universe of bizarre, surprising, and wonderfully pointless
          facts. Perfect for impressing friends, filling awkward silences, or
          just satisfying your curiosity.
        </p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={() => setPage("facts")}>
            🎲 Get a Random Fact
          </button>
          <button className="btn-secondary" onClick={() => setPage("facts")}>
            Learn More ↓
          </button>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <span className="stat-num">∞</span>
            <span className="stat-label">Random Facts</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <span className="stat-num">0</span>
            <span className="stat-label">API Keys Needed</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <span className="stat-num">100%</span>
            <span className="stat-label">Free Forever</span>
          </div>
        </div>
      </div>

      <div className="hero-cards">
        <div className="preview-card card-1">
          <span className="card-emoji">🐙</span>
          <p>Octopuses have three hearts and blue blood.</p>
        </div>
        <div className="preview-card card-2">
          <span className="card-emoji">🍯</span>
          <p>Honey never spoils. 3000-year-old honey is still edible.</p>
        </div>
        <div className="preview-card card-3">
          <span className="card-emoji">🦦</span>
          <p>Sea otters hold hands while sleeping so they don't drift apart.</p>
        </div>
      </div>
    </main>
  );
}

export default Hero;