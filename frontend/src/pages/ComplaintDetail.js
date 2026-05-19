import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getComplaint, updateComplaintStatus, deleteComplaint, analyzeComplaint } from '../services/api';

function ComplaintDetail({ user }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [newStatus, setNewStatus] = useState('');
  const [analyzing, setAnalyzing] = useState(false);

  useEffect(() => {
    fetchComplaint();
  }, [id]);

  const fetchComplaint = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await getComplaint(id);
      
      if (response.data.success) {
        setComplaint(response.data.data);
        setNewStatus(response.data.data.status);
      }
    } catch (err) {
      setError('Failed to fetch complaint details');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async () => {
    if (!user) {
      setError('Please login to update status');
      return;
    }

    try {
      const response = await updateComplaintStatus(id, newStatus);
      
      if (response.data.success) {
        setSuccess('Status updated successfully');
        setComplaint(response.data.data);
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update status');
    }
  };

  const handleDelete = async () => {
    if (!user) {
      setError('Please login to delete complaint');
      return;
    }

    if (window.confirm('Are you sure you want to delete this complaint?')) {
      try {
        await deleteComplaint(id);
        navigate('/complaints');
      } catch (err) {
        setError('Failed to delete complaint');
      }
    }
  };

  const handleAIAnalysis = async () => {
    setAnalyzing(true);
    setError('');

    try {
      const response = await analyzeComplaint({
        complaintId: id,
        title: complaint.title,
        description: complaint.description,
        category: complaint.category
      });

      if (response.data.success) {
        setComplaint(response.data.data.complaint);
        setSuccess('AI analysis completed successfully');
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (err) {
      setError('AI analysis failed');
    } finally {
      setAnalyzing(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return <div className="loading">Loading complaint details...</div>;
  }

  if (!complaint) {
    return <div className="container"><div className="alert alert-error">Complaint not found</div></div>;
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1>Complaint Details</h1>
        <p>View and manage complaint information</p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="card">
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '20px'}}>
          <div>
            <h2>{complaint.title}</h2>
            <p style={{color: '#666', marginTop: '5px'}}>
              Submitted on {formatDate(complaint.createdAt)}
            </p>
          </div>
          <div style={{display: 'flex', gap: '10px'}}>
            <span className={`badge badge-${complaint.status.toLowerCase().replace(' ', '-')}`}>
              {complaint.status}
            </span>
            {complaint.priority && (
              <span className={`badge badge-${complaint.priority.toLowerCase()}`}>
                {complaint.priority}
              </span>
            )}
          </div>
        </div>

        <div style={{marginBottom: '15px'}}>
          <strong>Name:</strong> {complaint.name}
        </div>
        <div style={{marginBottom: '15px'}}>
          <strong>Email:</strong> {complaint.email}
        </div>
        <div style={{marginBottom: '15px'}}>
          <strong>Category:</strong> {complaint.category}
        </div>
        <div style={{marginBottom: '15px'}}>
          <strong>Location:</strong> {complaint.location}
        </div>
        {complaint.department && (
          <div style={{marginBottom: '15px'}}>
            <strong>Department:</strong> {complaint.department}
          </div>
        )}
        <div style={{marginBottom: '15px'}}>
          <strong>Description:</strong>
          <p style={{marginTop: '10px', lineHeight: '1.6'}}>{complaint.description}</p>
        </div>

        {complaint.aiSummary && (
          <div className="ai-analysis">
            <h3>🤖 AI Analysis</h3>
            <div className="ai-analysis-item">
              <strong>Summary:</strong> {complaint.aiSummary}
            </div>
            {complaint.autoResponse && (
              <div className="ai-analysis-item">
                <strong>Auto Response:</strong>
                <p style={{marginTop: '10px', padding: '10px', background: 'white', borderRadius: '5px'}}>
                  {complaint.autoResponse}
                </p>
              </div>
            )}
          </div>
        )}

        {user && (
          <div style={{marginTop: '30px', paddingTop: '20px', borderTop: '1px solid #ddd'}}>
            <h3>Update Status</h3>
            <div style={{display: 'flex', gap: '10px', marginTop: '15px', alignItems: 'center'}}>
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
                style={{padding: '10px', borderRadius: '5px', border: '1px solid #ddd'}}
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
                <option value="Rejected">Rejected</option>
              </select>
              <button onClick={handleStatusUpdate} className="btn btn-primary">
                Update Status
              </button>
              <button
                onClick={handleAIAnalysis}
                className="btn btn-success"
                disabled={analyzing}
              >
                {analyzing ? 'Analyzing...' : '🤖 Run AI Analysis'}
              </button>
              <button onClick={handleDelete} className="btn btn-danger">
                Delete
              </button>
            </div>
          </div>
        )}

        <div style={{marginTop: '20px'}}>
          <button onClick={() => navigate('/complaints')} className="btn btn-primary">
            ← Back to Complaints
          </button>
        </div>
      </div>
    </div>
  );
}

export default ComplaintDetail;
