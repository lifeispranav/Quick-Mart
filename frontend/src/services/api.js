import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5001/api/v1',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('quick_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 globally — clear token and redirect to auth
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('quick_token');
      localStorage.removeItem('quick_user');
      window.location.href = '/auth';
    }
    return Promise.reject(error);
  }
);

export default api;
