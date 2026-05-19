import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllComplaints, searchByLocation } from '../services/api';

function ComplaintList({ user }) {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    category: '',
    status: '',
    location: ''
  });

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    setLoading(true);
    setError('');

    try {
      const params = {};
      if (filters.category) params.category = filters.category;
      if (filters.status) params.status = filters.status;

      const response = await getAllComplaints(params);
      
      if (response.data.success) {
        setComplaints(response.data.data);
      }
    } catch (err) {
      setError('Failed to fetch complaints');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const handleSearch = async () => {
    if (filters.location) {
      setLoading(true);
      try {
        const response = await searchByLocation(filters.location);
        if (response.data.success) {
          setComplaints(response.data.data);
        }
      } catch (err) {
        setError('Search failed');
      } finally {
        setLoading(false);
      }
    } else {
      fetchComplaints();
    }
  };

  const handleReset = () => {
    setFilters({
      category: '',
      status: '',
      location: ''
    });
    fetchComplaints();
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return <div className="loading">Loading complaints...</div>;
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1>All Complaints</h1>
        <p>View and track complaint status</p>
      </div>

      <div className="filters">
        <h3>Filter Complaints</h3>
        <div className="filter-group">
          <select name="category" value={filters.category} onChange={handleFilterChange}>
            <option value="">All Categories</option>
            <option value="Water Supply">Water Supply</option>
            <option value="Electricity">Electricity</option>
            <option value="Garbage">Garbage</option>
            <option value="Road">Road</option>
            <option value="Street Light">Street Light</option>
            <option value="Other">Other</option>
          </select>

          <select name="status" value={filters.status} onChange={handleFilterChange}>
            <option value="">All Status</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
            <option value="Rejected">Rejected</option>
          </select>

          <input
            type="text"
            name="location"
            value={filters.location}
            onChange={handleFilterChange}
            placeholder="Search by location"
          />

          <button onClick={handleSearch} className="btn btn-primary">Search</button>
          <button onClick={handleReset} className="btn btn-success">Reset</button>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {complaints.length === 0 ? (
        <div className="card">
          <p style={{textAlign: 'center', padding: '40px'}}>No complaints found</p>
        </div>
      ) : (
        <>
          <p style={{marginBottom: '20px', color: '#666'}}>
            Showing {complaints.length} complaint(s)
          </p>
          <div className="grid">
            {complaints.map(complaint => (
              <Link
                key={complaint._id}
                to={`/complaints/${complaint._id}`}
                style={{textDecoration: 'none', color: 'inherit'}}
              >
                <div className="complaint-card">
                  <h3>{complaint.title}</h3>
                  <p><strong>Category:</strong> {complaint.category}</p>
                  <p><strong>Location:</strong> {complaint.location}</p>
                  <p style={{
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical'
                  }}>
                    {complaint.description}
                  </p>
                  <div className="complaint-meta">
                    <span className={`badge badge-${complaint.status.toLowerCase().replace(' ', '-')}`}>
                      {complaint.status}
                    </span>
                    {complaint.priority && (
                      <span className={`badge badge-${complaint.priority.toLowerCase()}`}>
                        {complaint.priority}
                      </span>
                    )}
                  </div>
                  <p style={{fontSize: '12px', color: '#999', marginTop: '10px'}}>
                    {formatDate(complaint.createdAt)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default ComplaintList;
