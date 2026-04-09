import React from 'react';
import { ExternalLink, Landmark, Globe, MessageCircle, Cpu, User } from 'lucide-react';

const Resources = () => {
  const publicLinks = [
    { 
      name: "National Portal of India", 
      url: "https://www.india.gov.in/",
      description: "The single window access to information and services being provided by the various Indian Government entities.",
      icon: <Globe size={48} className="resource-icon" />
    },
    { 
      name: "MyGov - Citizen Engagement", 
      url: "https://www.mygov.in/",
      description: "A platform for citizen engagement in the governance of India. Voice your opinion and participate in policy making.",
      icon: <MessageCircle size={48} className="resource-icon" />
    },
    { 
      name: "Digital India", 
      url: "https://www.digitalindia.gov.in/",
      description: "A flagship program of the Government of India with a vision to transform India into a digitally empowered society.",
      icon: <Cpu size={48} className="resource-icon" />
    },
    { 
      name: "PMO India", 
      url: "https://www.pmo.gov.in/",
      description: "Official website of the Prime Minister's Office of India. Get latest news and initiatives from the PM.",
      icon: <User size={48} className="resource-icon" />
    }
  ];

  return (
    <div className="resources-page">
      <div className="hero-banner" style={{ padding: '3rem 1rem' }}>
        <h1>Public Resources & Portals</h1>
        <p>Official government portals for information, engagement, and digital services.</p>
      </div>

      <div className="grid-container">
        {publicLinks.map((link, index) => (
          <div className="card resource-card" key={index}>
            <div className="resource-header">
              {link.icon}
              <h3 className="card-title">{link.name}</h3>
            </div>
            <p className="resource-description">{link.description}</p>
            <a 
              href={link.url} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-primary"
              style={{ width: '100%', marginTop: '1rem' }}
            >
              Visit Portal <ExternalLink size={16} />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Resources;
