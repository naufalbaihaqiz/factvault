import { useState, useEffect } from "react";
import "./FactFeature.css";

function FactFeature() {
  const [fact, setFact] = useState("");
  const [source, setSource] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [history, setHistory] = useState([]);
  const [copied, setCopied] = useState(false);
  const [count, setCount] = useState(0);

  const fetchFact = async () => {
    setLoading(true);
    setError("");
    setCopied(false);
    try {
      const res = await fetch(
        "https://uselessfacts.jsph.pl/api/v2/facts/random?language=en"
      );
      if (!res.ok) throw new Error("Failed to fetch fact");
      const data = await res.json();
      setFact(data.text);
      setSource(data.source_url || data.source || "");
      setHistory((prev) => [data.text, ...prev].slice(0, 5));
      setCount((prev) => prev + 1);
    } catch (err) {
      setError("Oops! Failed to load a fact. Check your connection.");
    } finally {
      setLoading(false);
    }
  };

  const copyFact = () => {
    navigator.clipboard.writeText(fact);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareFact = () => {
    if (navigator.share) {
      navigator.share({ title: "Random Fact", text: fact });
    } else {
      copyFact();
    }
  };

  useEffect(() => {
    fetchFact();
  }, []);

  return (
    <section className="fact-section">
      <div className="fact-header">
        <h2>🎲 Random Fact Generator</h2>
        <p>Powered by <a href="https://uselessfacts.jsph.pl" target="_blank" rel="noreferrer">Useless Facts API</a></p>
        <div className="fact-counter">Facts Discovered: <strong>{count}</strong></div>
      </div>

      <div className="fact-card-wrapper">
        <div className={`fact-card ${loading ? "loading" : ""} ${error ? "error-card" : ""}`}>
          {loading ? (
            <div className="fact-loading">
              <div className="spinner"></div>
              <p>Fetching a random fact...</p>
            </div>
          ) : error ? (
            <div className="fact-error">
              <span>⚠️</span>
              <p>{error}</p>
            </div>
          ) : (
            <>
              <div className="fact-quote-icon">"</div>
              <p className="fact-text">{fact}</p>
              {source && (
                <a className="fact-source" href={source} target="_blank" rel="noreferrer">
                  Source ↗
                </a>
              )}
              <div className="fact-actions">
                <button className="action-btn copy-btn" onClick={copyFact}>
                  {copied ? "✅ Copied!" : "📋 Copy"}
                </button>
                <button className="action-btn share-btn" onClick={shareFact}>
                  🔗 Share
                </button>
              </div>
            </>
          )}
        </div>

        <button
          className={`fetch-btn ${loading ? "disabled" : ""}`}
          onClick={fetchFact}
          disabled={loading}
        >
          {loading ? "Loading..." : "✨ Get New Fact"}
        </button>
      </div>

      {history.length > 1 && (
        <div className="fact-history">
          <h3>📜 Recent Facts</h3>
          <ul>
            {history.slice(1).map((h, i) => (
              <li key={i} className="history-item">
                <span className="history-num">{i + 1}</span>
                <p>{h}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

export default FactFeature;