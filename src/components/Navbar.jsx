import "./Navbar.css";

function Navbar({ page, setPage }) {
  return (
    <nav className="navbar">
      <div className="navbar-logo" onClick={() => setPage("home")}>
        <span className="logo-icon">🧠</span>
        <span className="logo-text">FactVault</span>
      </div>
      <ul className="navbar-links">
        <li>
          <button
            className={`nav-btn ${page === "home" ? "active" : ""}`}
            onClick={() => setPage("home")}
          >
            Home
          </button>
        </li>
        <li>
          <button
            className={`nav-btn ${page === "facts" ? "active" : ""}`}
            onClick={() => setPage("facts")}
          >
            Random Facts
          </button>
        </li>
      </ul>
      <button className="nav-cta" onClick={() => setPage("facts")}>
        Get a Fact →
      </button>
    </nav>
  );
}

export default Navbar;