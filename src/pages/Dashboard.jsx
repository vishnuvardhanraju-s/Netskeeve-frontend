import React, { useState } from 'react';
import { 
  PlusCircle, 
  MapPin, 
  Tag, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  MessageSquare,
  BarChart3,
  Users
} from 'lucide-react';

const Dashboard = () => {
  // Hardcoded mockup data for demo
  const [issues, setIssues] = useState([
    {
      id: 1,
      title: "Broken Water Main - Sector 4",
      description: "A major water pipe has burst near the main intersection, causing flooding and water shortage for 50 households. We need immediate repair workers dispatched.",
      category: "Utilities",
      location: "Sector 4, Main Square",
      status: "IN_PROGRESS",
      createdAt: "2024-03-25T10:00:00Z",
      responses: [
        { politician: "Hon. Sarah Johnson", content: "Repair crews have been dispatched and should be on-site within an hour. We expect water to be restored by evening.", date: "2024-03-25T11:30:00Z" }
      ]
    },
    {
      id: 2,
      title: "Street Light Outage - Residency Road",
      description: "Multiple street lights are out along the street between Block A and Block B. It makes it very unsafe to walk home after dark.",
      category: "Public Safety",
      location: "Residency Road",
      status: "OPEN",
      createdAt: "2024-03-28T09:15:00Z",
      responses: []
    },
    {
      id: 3,
      title: "Pothole Repair Needed - Airport Hwy",
      description: "Large pothole in the left lane of the highway is causing significant traffic slow-downs and potential tire damage for commuters.",
      category: "Roads",
      location: "Highway 101, Exit 12",
      status: "RESOLVED",
      createdAt: "2024-03-20T14:45:00Z",
      responses: [
        { politician: "Office of Transport", content: "Road maintenance team has completed the patch work. This section is now fully functional.", date: "2024-03-22T10:00:00Z" }
      ]
    },
    {
      id: 4,
      title: "Garbage Collection Delay - Nehru Colony",
      description: "The garbage truck hasn't visited our colony in the last 4 days. Waste is piling up and causing hygiene issues.",
      category: "Sanitation",
      location: "Nehru Colony, Lane 4",
      status: "OPEN",
      createdAt: "2024-03-29T08:30:00Z",
      responses: []
    }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ title: '', description: '', category: '', location: '' });

  const stats = {
    total: issues.length,
    resolved: issues.filter(i => i.status === 'RESOLVED').length,
    pending: issues.filter(i => i.status === 'OPEN').length,
    inProgress: issues.filter(i => i.status === 'IN_PROGRESS').length
  };

  const handleInputChange = (e) => setFormData({...formData, [e.target.name]: e.target.value});

  const handleAddIssue = (e) => {
    e.preventDefault();
    const newIssue = {
      ...formData,
      id: Date.now(),
      status: 'OPEN',
      createdAt: new Date().toISOString(),
      responses: []
    };
    setIssues([newIssue, ...issues]);
    setShowForm(false);
    setFormData({ title: '', description: '', category: '', location: '' });
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'RESOLVED': return <span className="badge badge-RESOLVED"><CheckCircle2 size={12} /> Resolved</span>;
      case 'IN_PROGRESS': return <span className="badge badge-IN_PROGRESS"><Clock size={12} /> In Progress</span>;
      default: return <span className="badge badge-OPEN"><AlertCircle size={12} /> Open</span>;
    }
  };

  return (
    <div className="dashboard-container">
      {/* Stats Header */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#e0e7ff', color: '#4338ca' }}><BarChart3 /></div>
          <div className="stat-info">
            <span className="stat-label">Total Submissions</span>
            <span className="stat-value">{stats.total}</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#dcfce7', color: '#15803d' }}><CheckCircle2 /></div>
          <div className="stat-info">
            <span className="stat-label">Resolved</span>
            <span className="stat-value">{stats.resolved}</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#fef3c7', color: '#b45309' }}><Clock /></div>
          <div className="stat-info">
            <span className="stat-label">Pending Action</span>
            <span className="stat-value">{stats.pending + stats.inProgress}</span>
          </div>
        </div>
      </div>

      <div className="dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h2>Platform Overview</h2>
          <p style={{ color: 'var(--text-muted)' }}>Public dashboard for monitoring local issue responses.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          <PlusCircle size={18} /> {showForm ? 'Cancel Report' : 'Report New Issue'}
        </button>
      </div>

      {showForm && (
        <div className="card" style={{ marginBottom: '2rem', border: '1px solid var(--primary)', boxShadow: '0 4px 12px rgba(0,48,135,0.1)' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>Submit a Public Complaint</h3>
          <form onSubmit={handleAddIssue}>
            <div className="form-group">
              <label className="form-label">Issue Title</label>
              <input type="text" name="title" className="form-control" placeholder="Brief summary of the problem" value={formData.title} onChange={handleInputChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">Detailed Description</label>
              <textarea name="description" className="form-control" rows="4" placeholder="Explain the situation in detail..." value={formData.description} onChange={handleInputChange} required />
            </div>
            <div className="grid-container" style={{ gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Category</label>
                <select name="category" className="form-control" value={formData.category} onChange={handleInputChange} required>
                  <option value="">Select Category</option>
                  <option value="Roads">Roads & Traffic</option>
                  <option value="Utilities">Water & Electricity</option>
                  <option value="Sanitation">Sanitation & Waste</option>
                  <option value="Safety">Public Safety</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Location</label>
                <input type="text" name="location" className="form-control" placeholder="Street, Sector, or Zone" value={formData.location} onChange={handleInputChange} required />
              </div>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.75rem' }}>Post Public Report</button>
          </form>
        </div>
      )}

      <div className="issues-list">
        {issues.map(issue => (
          <div key={issue.id} className="card issue-card-full" style={{ padding: '2rem', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <div>
                <h3 className="card-title" style={{ fontSize: '1.4rem' }}>{issue.title}</h3>
                <div className="issue-meta-tags">
                  <span className="meta-tag"><MapPin size={14} /> {issue.location}</span>
                  <span className="meta-tag"><Tag size={14} /> {issue.category}</span>
                  <span className="meta-tag"><Clock size={14} /> {new Date(issue.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
              {getStatusBadge(issue.status)}
            </div>
            
            <p className="issue-text" style={{ fontSize: '1.05rem', lineHeight: '1.6', color: '#374151', marginBottom: '1.5rem' }}>
              {issue.description}
            </p>

            {issue.responses.length > 0 ? (
              <div className="responses-section" style={{ backgroundColor: '#f8fafc', padding: '1.25rem', borderRadius: '8px', borderLeft: '4px solid var(--primary)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', color: 'var(--primary)', fontWeight: '600' }}>
                  <MessageSquare size={16} /> Official Response
                </div>
                {issue.responses.map((resp, idx) => (
                  <div key={idx}>
                    <p style={{ fontStyle: 'italic', marginBottom: '0.5rem' }}>"{resp.content}"</p>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      — {resp.politician} on {new Date(resp.date).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="no-response-notice" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                <Clock size={14} /> Awaiting official response from district representatives.
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
