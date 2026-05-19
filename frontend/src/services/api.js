import axios from 'axios';

// Base URL - change this to your deployed backend URL
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests if available
api.interceptors.request.use(
  (config) => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && user.token) {
      config.headers.Authorization = `Bearer ${user.token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth APIs
export const register = (userData) => api.post('/auth/register', userData);
export const login = (credentials) => api.post('/auth/login', credentials);
export const getMe = () => api.get('/auth/me');

// Complaint APIs
export const addComplaint = (complaintData) => api.post('/complaints', complaintData);
export const getAllComplaints = (params) => api.get('/complaints', { params });
export const getComplaint = (id) => api.get(`/complaints/${id}`);
export const updateComplaintStatus = (id, status) => api.put(`/complaints/${id}`, { status });
export const deleteComplaint = (id) => api.delete(`/complaints/${id}`);
export const searchByLocation = (location) => api.get(`/complaints/search?location=${location}`);

// AI APIs
export const analyzeComplaint = (data) => api.post('/ai/analyze', data);

export default api;
