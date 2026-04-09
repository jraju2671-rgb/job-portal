import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (data) => api.post('/users/register/', data),
  login: (data) => api.post('/users/login/', data),
  refreshToken: (data) => api.post('/token/refresh/', data),
  getProfile: () => api.get('/users/profile/'),
  updateProfile: (data) => api.patch('/users/profile/', data),
};

export const jobsAPI = {
  getJobs: () => api.get('/jobs/'),
  createJob: (data) => api.post('/jobs/', data),
  getJob: (id) => api.get(`/jobs/${id}/`),
  updateJob: (id, data) => api.patch(`/jobs/${id}/`, data),
  deleteJob: (id) => api.delete(`/jobs/${id}/`),
  searchJobs: (params) => api.get('/jobs/search/', { params }),
  applyForJob: (jobId) => api.post(`/jobs/${jobId}/apply/`),
  getMyJobs: () => api.get('/jobs/my-jobs/'),
  getMyApplications: () => api.get('/jobs/applications/'),
  getJobApplications: (jobId) => api.get(`/jobs/${jobId}/applications/`),
};

export default api;