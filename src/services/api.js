// src/services/api.js
import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:8080/api' });

// Request interceptor: attach token to every request
API.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Response interceptor: handle 401 globally
API.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default API;

// Auth API calls
export const authAPI = {
  register: (data) => API.post('/auth/register', data),
  login:    (data) => API.post('/auth/login', data),
};

// Article API calls
export const articleAPI = {
  getAll:      (params) => API.get('/articles', { params }),
  getById:     (id)     => API.get(`/articles/${id}`),
  getMy:       ()       => API.get('/articles/my'),
  create:      (data)   => API.post('/articles', data),
  update:      (id, d)  => API.put(`/articles/${id}`, d),
  delete:      (id)     => API.delete(`/articles/${id}`),
};

// AI API calls
export const aiAPI = {
  improve:  (content, action) => API.post('/ai/improve', { content, action }),
  summary:  (content)         => API.post('/ai/summary', { content }),
  tags:     (content)         => API.post('/ai/tags',    { content }),
};
