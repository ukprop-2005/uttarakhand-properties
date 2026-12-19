import axios from 'axios';

const API_BASE_URL = (import.meta.env.VITE_API_URL || '/api').replace(/\/+$/, '');

export const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  timeout: 25000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('up_admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      (error.code === 'ECONNABORTED'
        ? 'Request timed out. Please try again.'
        : error.message === 'Network Error'
          ? 'Unable to connect to the server. Please make sure the backend API is running.'
          : 'Something went wrong. Please try again.');
    return Promise.reject(Object.assign(error, { userMessage: message }));
  }
);

export const getErrorMessage = (error) =>
  error?.userMessage || error?.response?.data?.message || error?.message || 'Unexpected error.';
