import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <span className="logo-icon">🧠</span>
          <span>FactVault</span>
        </div>
        <p className="footer-text">
          Built with ❤️ using React + Vite · Data from{" "}
          <a href="https://uselessfacts.jsph.pl" target="_blank" rel="noreferrer">
            Useless Facts API
          </a>
        </p>
        <p className="footer-copy">© 2025 FactVault · Final Project Web Dev 2.0</p>
      </div>
    </footer>
  );
}

export default Footer;