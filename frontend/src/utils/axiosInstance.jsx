// utils/axiosInstance.js (optional but recommended)
import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: '/api', // adjust if needed
});

// Add auth token from localStorage or cookies
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem('token'); // or however you're storing it
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosInstance;
