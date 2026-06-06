import axios from 'axios';

const API = axios.create({ baseURL: process.env.REACT_APP_API_URL });

API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) req.headers['x-auth-token'] = token;
  return req;
});

export const signup = (data) => API.post('/api/auth/signup', data);
export const login = (data) => API.post('/api/auth/login', data);
export const fetchPosts = (page = 1) => API.get(`/api/posts?page=${page}&limit=10`);
export const createPost = (formData) => API.post('/api/posts', formData);
export const likePost = (postId) => API.post(`/api/posts/${postId}/like`);
export const commentOnPost = (postId, text) => API.post(`/api/posts/${postId}/comment`, { text });

export default API;