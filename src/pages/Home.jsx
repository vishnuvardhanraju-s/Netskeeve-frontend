import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { MapPin, Calendar, CheckSquare } from 'lucide-react';

const Home = () => {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchIssues();
  }, []);

  const fetchIssues = async () => {
    try {
      const response = await api.get('/public/issues');
      setIssues(response.data.content || []);
    } catch (error) {
      console.error("Error fetching issues", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="hero-banner">
        <h1>Welcome to NetsKeeve</h1>
        <p>A transparent platform for citizens to communicate with elected politicians. Report issues, track progress, and hold leaders accountable.</p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link to="/dashboard" className="btn btn-primary" style={{ border: '1px solid white', padding: '0.8rem 2rem', fontSize: '1.2rem' }}>
            Report an Issue & Access Dashboard
          </Link>
        </div>
      </div>

      <div className="card" style={{ padding: '3rem', textAlign: 'center', marginTop: '2rem' }}>
        <h2>Ready to make a difference?</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
          The NetsKeeve platform allows you to submit complaints directly to your elected representatives and track the resolution process in real-time.
        </p>
        <Link to="/dashboard" className="btn btn-outline" style={{ fontSize: '1.1rem' }}>
          Get Started Now
        </Link>
      </div>
    </div>
  );
};

export default Home;
