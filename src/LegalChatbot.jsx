import React from "react";
import "./LegalChatbot.css";

function LegalChatbot() {
  return (
    <div className="chatbot-outer">
      <div className="chatbot-container">
        <div className="model-select-wrapper">
          <select className="model-select" aria-label="Choose AI model">
            <option></option>
          </select>
        </div>

        <div className="chat-message-wrapper" role="log" aria-live="polite" aria-relevant="additions">
          <div className="bot-message">
            Hello! I'm your AI legal assistant. How can I help you with your legal questions today?
            <time className="message-time">12:55 PM</time>
          </div>
        </div>

        <div className="chat-prompts">
          <button className="prompt-button" type="button">How is alimony calculated?</button>
          <button className="prompt-button" type="button">What are my tenant rights?</button>
          <button className="prompt-button" type="button">Explain copyright law basics</button>
          <button className="prompt-button" type="button">How does small claims court work?</button>
        </div>

        <form className="chat-input-form" onSubmit={e => e.preventDefault()}>
          <input
            className="chat-input"
            type="text"
            aria-label="Type your legal question"
            placeholder="Type your legal question..."
            autoComplete="off"
            spellCheck="false"
          />
          <button className="send-button" type="submit" aria-label="Send question">➤</button>
        </form>

        <p className="chat-disclaimer">
          This AI assistant provides general legal information, not specific legal advice. For personalized advice, please consult a qualified legal professional.
        </p>
      </div>
    </div>
  );
}

export default LegalChatbot;
