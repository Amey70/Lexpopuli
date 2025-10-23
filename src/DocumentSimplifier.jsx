import React from "react";
import "./DocumentSimplifier.css";

function DocumentSimplifier() {
  return (
    <div className="simplifier-container">
      <div className="simplifier-header">
        <h1>Legal Document Simplifier</h1>
        <p>Upload your legal document and get a simplified, easy-to-understand explanation</p>
      </div>
      <div className="simplifier-main">
        {/* Left Card: How it Works */}
        <div className="card how-it-works">
          <h2>How It Works</h2>
          <p>Our AI simplifies complex legal documents into plain language</p>
          <ol>
            <li>
              <span className="step-circle">1</span>
              <div>
                <b>Upload Your Document</b>
                <div className="step-desc">Upload any legal document (supports plain text and PDF)</div>
              </div>
            </li>
            <li>
              <span className="step-circle">2</span>
              <div>
                <b>AI Processing</b>
                <div className="step-desc">Our AI analyzes the document and identifies key legal concepts</div>
              </div>
            </li>
            <li>
              <span className="step-circle">3</span>
              <div>
                <b>Get Simplified Explanation</b>
                <div className="step-desc">
                  Receive a clear, plain-language explanation of your document's content
                </div>
              </div>
            </li>
          </ol>
        </div>
        {/* Right Card: Upload */}
        <div className="card upload-document">
          <h2>Upload Document</h2>
          <div className="upload-subtitle">
            Supported formats: PDF, Word, Text (Max 10MB)
          </div>
          <div className="upload-box">
            <div className="upload-icon">
              <span role="img" aria-label="upload">⬆️</span>
            </div>
            <div>
              <b>Drag and drop your file here</b>, or <span className="browse-link">browse</span>
            </div>
            <div className="upload-hint">
              PDF, Word, or Text files up to 10MB
            </div>
          </div>
        </div>
      </div>
      <div className="need-help">
        <h2>Need More Help?</h2>
        <p>
          If you need personalized assistance understanding your legal documents, connect with a legal professional.
        </p>
        <button className="find-help">Find Legal Help</button>
      </div>
    </div>
  );
}
export default DocumentSimplifier;
