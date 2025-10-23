import React, { useState } from "react";
import LegalChatbot from "./LegalChatbot";
import RightsVisualizer from "./RightsVisualizer";
import DocumentSimplifier from "./DocumentSimplifier";
import legalImg from "./assets/legalimage.jpg";
import "./App.css";

function App() {
  const [page, setPage] = useState("home");
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">LexPopuli</div>
        <ul className="nav-links">
          <li>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setPage("home");
              }}
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setPage("chatbot");
              }}
            >
              AI Legal Chatbot
            </a>
          </li>
          <li>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setPage("rights");
              }}
            >
              Rights Visualizer
            </a>
          </li>
          <li>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setPage("simplifier");
              }}
            >
              Document Simplifier
            </a>
          </li>
        </ul>
        <div className="nav-buttons">
          <button className="dark-toggle" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
          <button className="signin-btn">Sign In</button>
        </div>
      </nav>

      {/* Page Content */}
      <div style={{ paddingTop: "70px" }}>
        {page === "home" && (
          <>
            {/* Hero Section */}
            <section className="hero">
              <div className="hero-text">
                <h1>Simplifying Legal Knowledge for All Indians</h1>
                <p>
                  LegalEase makes the justice system accessible through AI-powered
                  tools, plain language explanations, and personalized guidance.
                </p>
                <div className="hero-buttons">
                  <button className="primary-btn" onClick={() => setPage("chatbot")}>
                    Get Started Free
                  </button>
                  <button className="secondary-btn" onClick={() => setPage("simplifier")}>
                    Find Legal Help
                  </button>
                </div>
              </div>
              <div className="hero-img">
                <img src={legalImg} alt="Legal illustration" />
              </div>
            </section>

            {/* Mission Section */}
            <section className="mission">
              <h2>Our Mission</h2>
              <p>
                We believe that legal knowledge should be accessible to everyone, not just those
                who can afford expensive lawyers. LegalEase uses AI and plain language to demystify
                the legal system, empowering citizens to understand and exercise their rights.
              </p>
            </section>

            {/* Core Features Section */}
            <section className="core-features">
              <h2>Core Features</h2>
              <p>Powerful tools designed to simplify your legal journey</p>
              <div className="features-grid">
                <div className="feature-card">
                  <div className="feature-icon">💬</div>
                  <h3>AI Legal Chatbot</h3>
                  <p>Get instant answers to your legal questions from our AI-powered chatbot.</p>
                  <a href="#" className="explore-link" onClick={() => setPage("chatbot")}>Explore →</a>
                </div>
                <div className="feature-card">
                  <div className="feature-icon">⚖️</div>
                  <h3>Legal Rights Visualizer</h3>
                  <p>Understand your legal rights in simple language with interactive visualizations.</p>
                  <a href="#" className="explore-link" onClick={() => setPage("rights")}>Explore →</a>
                </div>
                <div className="feature-card">
                  <div className="feature-icon">🔍</div>
                  <h3>Document Simplifier</h3>
                  <p>Summerise your legal document</p>
                  <a href="#" className="explore-link">Explore →</a>
                </div>
              
              </div>
            </section>
          </>
        )}

        {page === "chatbot" && <LegalChatbot />}
        {page === "rights" && <RightsVisualizer />}
        {page === "simplifier" && <DocumentSimplifier />}
      </div>
    </div>
  );
}

export default App;
