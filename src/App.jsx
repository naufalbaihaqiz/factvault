import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FactFeature from "./components/FactFeature";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [page, setPage] = useState("home");

  return (
    <div className="app">
      <Navbar page={page} setPage={setPage} />
      {page === "home" ? <Hero setPage={setPage} /> : <FactFeature />}
      <Footer />
    </div>
  );
}

export default App;