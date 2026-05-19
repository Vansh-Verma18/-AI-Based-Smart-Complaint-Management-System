import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addComplaint, analyzeComplaint } from '../services/api';

function ComplaintForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    title: '',
    description: '',
    category: 'Water Supply',
    location: ''
  });
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const navigate = useNavigate();

  const categories = [
    'Water Supply',
    'Electricity',
    'Garbage',
    'Road',
    'Street Light',
    'Other'
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleAnalyze = async () => {
    if (!formData.title || !formData.description || !formData.category) {
      setError('Please fill in title, description, and category first');
      return;
    }

    setAnalyzing(true);
    setError('');

    try {
      const response = await analyzeComplaint({
        title: formData.title,
        description: formData.description,
        category: formData.category
      });

      if (response.data.success) {
        setAiAnalysis(response.data.data);
      }
    } catch (err) {
      setError('AI analysis failed. You can still submit the complaint.');
    } finally {
      setAnalyzing(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await addComplaint(formData);
      
      if (response.data.success) {
        // If we have AI analysis, update the complaint with it
        if (aiAnalysis) {
          await analyzeComplaint({
            complaintId: response.data.data._id,
            title: formData.title,
            description: formData.description,
            category: formData.category
          });
        }

        setSuccess('Complaint submitted successfully!');
        setTimeout(() => {
          navigate('/complaints');
        }, 2000);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit complaint. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1>Submit a Complaint</h1>
        <p>Fill out the form below to register your complaint</p>
      </div>

      <div className="card" style={{maxWidth: '800px', margin: '0 auto'}}>
        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Enter your name"
            />
          </div>

          <div className="form-group">
            <label>Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label>Complaint Title *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="Brief title of your complaint"
            />
          </div>

          <div className="form-group">
            <label>Complaint Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              placeholder="Describe your complaint in detail"
            />
          </div>

          <div className="form-group">
            <label>Category *</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Location *</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              placeholder="Enter location (e.g., Ghaziabad)"
            />
          </div>

          <div style={{display: 'flex', gap: '10px', marginBottom: '20px'}}>
            <button
              type="button"
              onClick={handleAnalyze}
              className="btn btn-success"
              disabled={analyzing}
            >
              {analyzing ? 'Analyzing...' : '🤖 AI Analysis'}
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Submitting...' : 'Submit Complaint'}
            </button>
          </div>
        </form>

        {aiAnalysis && (
          <div className="ai-analysis">
            <h3>🤖 AI Analysis Results</h3>
            <div className="ai-analysis-item">
              <strong>Priority:</strong> <span className={`badge badge-${aiAnalysis.priority.toLowerCase()}`}>{aiAnalysis.priority}</span>
            </div>
            <div className="ai-analysis-item">
              <strong>Recommended Department:</strong> {aiAnalysis.department}
            </div>
            <div className="ai-analysis-item">
              <strong>Summary:</strong> {aiAnalysis.summary}
            </div>
            <div className="ai-analysis-item">
              <strong>Auto Response:</strong>
              <p style={{marginTop: '10px', padding: '10px', background: 'white', borderRadius: '5px'}}>
                {aiAnalysis.autoResponse}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ComplaintForm;
