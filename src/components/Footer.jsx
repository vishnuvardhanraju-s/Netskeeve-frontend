import React from 'react';
import { ExternalLink, Landmark } from 'lucide-react';

const Footer = () => {
  const publicLinks = [
    { name: "National Portal of India", url: "https://www.india.gov.in/" },
    { name: "MyGov - Citizen Engagement", url: "https://www.mygov.in/" },
    { name: "Digital India", url: "https://www.digitalindia.gov.in/" },
    { name: "PMO India", url: "https://www.pmo.gov.in/" }
  ];

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <div className="footer-brand">
            <Landmark size={24} />
            <span>NetsKeeve</span>
          </div>
          <p>Connecting citizens with their representatives for a better tomorrow.</p>
        </div>
        
        <div className="footer-section">
          <h3>Public Resources</h3>
          <ul className="footer-links">
            {publicLinks.map((link, index) => (
              <li key={index}>
                <a href={link.url} target="_blank" rel="noopener noreferrer">
                  {link.name} <ExternalLink size={14} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} NetsKeeve Platform. Official Public Portal.</p>
      </div>
    </footer>
  );
};

export default Footer;
