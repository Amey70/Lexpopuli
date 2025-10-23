import React, { useState } from "react";
import "./RightsVisualizer.css";

const tabs = [
  "CyberCrimes Against Property",
  "CyberCrimes Against Individual",
  "CyberCrimes Against Society",
  "CyberCrimes Against Government",
];

const rightsData = {
  "CyberCrimes Against Property": [
    "Protection of their digital property, including data, intellectual property, software, and online assets.",
    "File complaints and seek legal remedies for hacking, data theft, ransomware attacks, copyright violations, and cyber squatting.",
    "Access government-supported portals like the National Cybercrime Reporting Portal to report incidents and track case progress.",
    "Expect law enforcement agencies and specialized Cyber Crime Cells to investigate and prosecute offenders.",
    "Demand strong cybersecurity measures such as multi-factor authentication, system updates, and data backups from service providers.",
    "Seek compensation for losses caused by negligence under relevant cyber laws.",
    "This is supported by statutes like the IT Act and Indian Penal Code, including penalties for hacking, identity theft, and data breaches.",
  ],
  "CyberCrimes Against Individual": [
    "Privacy and protection of personal information as a fundamental right (Article 21 of the Indian Constitution).",
    "Protection from unauthorized access, identity theft, cyberstalking, and cyber harassment.",
    "Request removal or blocking of harmful or non-consensual content under sections of the IT Act.",
    "Seek legal recourse for defamation, spam, phishing, and email spoofing.",
    "Demand accountability and transparency from digital platforms regarding data use and protection.",
    "Be informed and give consent for personal data use and processing.",
    "File complaints and access support via dedicated cybercrime portals.",
    "These rights are underpinned by legal provisions safeguarding privacy, consent, and protection against cyber harassment.",
  ],
  "CyberCrimes Against Society": [
    "Safety and protection against cyber terrorism, dissemination of illegal content (e.g., child pornography), and online hate speech.",
    "Expect government regulation and enforcement to curb harmful digital content.",
    "Reporting mechanisms to flag and remove illegal or harmful online materials.",
    "Transparency and accountability from internet intermediaries under IT Rules and blocking orders for malicious content.",
    "These rights help maintain social order, national security, and public trust in cyberspace.",
  ],
  "CyberCrimes Against Government": [
    "Expect government protection through cybersecurity laws and national defense systems against attacks aimed at disrupting governance.",
    "Transparency about data interception or monitoring done by the government in compliance with legal procedures.",
    "Access to government-supported reporting portals for cybercrimes impacting national infrastructure or services.",
    "Assurance from their government for safeguarding critical information infrastructure.",
    "Fair judicial redress in cases involving government-related cyber incidents.",
    "These rights balance national security interests with individual freedoms and legal safeguards.",
  ],
};

const RightsVisualizer = () => {
  const [activeTab, setActiveTab] = useState(tabs[0]);

  return (
    <div className="visualizer-outer">
      <div className="visualizer-header">
        <h1>Legal Rights Visualizer</h1>
        <p>Explore your legal rights in simple, easy-to-understand language</p>
      </div>
      <div className="tab-bar">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={activeTab === tab ? "tab active" : "tab"}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="rights-card">
        <h2>{activeTab}</h2>
        <p>
          Here are your legal rights regarding {activeTab.toLowerCase()}.
        </p>
        <ul>
          {rightsData[activeTab].map((item, idx) => (
            <li key={idx} style={{ marginBottom: "12px", fontSize: '1.07rem', color: '#334155' }}>
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div className="help-card">
        <h3>Understanding Your Rights</h3>
        <p>
          Knowing your legal rights is the first step toward accessing justice. The information provided here is simplified for better understanding but is based on actual Indian laws and legal provisions.<br /><br />
          Remember that laws can change, and specific circumstances may affect how these rights apply to your situation. When facing a legal issue, it's always advisable to consult with a qualified legal professional.
        </p>
        <button className="find-help-btn">Find Legal Help</button>
      </div>
    </div>
  );
};

export default RightsVisualizer;
