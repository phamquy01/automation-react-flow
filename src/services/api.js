import axios from 'axios';

// Tạo axios instance với base configuration
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Thêm auth token nếu có
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    console.log(`Making ${config.method?.toUpperCase()} request to: ${config.url}`);
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    console.log(`Response received from: ${response.config.url}`);
    return response.data;
  },
  (error) => {
    console.error('Response error:', error);
    
    // Xử lý các lỗi phổ biến
    if (error.response?.status === 401) {
      // Token expired - redirect to login
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    
    return Promise.reject(error);
  }
);

// API methods
export const apiService = {
  // GET request
  get: (url, config = {}) => api.get(url, config),
  
  // POST request
  post: (url, data = {}, config = {}) => api.post(url, data, config),
  
  // PUT request
  put: (url, data = {}, config = {}) => api.put(url, data, config),
  
  // PATCH request
  patch: (url, data = {}, config = {}) => api.patch(url, data, config),
  
  // DELETE request
  delete: (url, config = {}) => api.delete(url, config),
};

// Specific API calls
export const userService = {
  getAllUsers: () => apiService.get('/users'),
  getUserById: (id) => apiService.get(`/users/${id}`),
  createUser: (userData) => apiService.post('/users', userData),
  updateUser: (id, userData) => apiService.put(`/users/${id}`, userData),
  deleteUser: (id) => apiService.delete(`/users/${id}`),
};

export const postService = {
  getAllPosts: () => apiService.get('/posts'),
  getPostById: (id) => apiService.get(`/posts/${id}`),
  getPostsByUserId: (userId) => apiService.get(`/posts?userId=${userId}`),
  createPost: (postData) => apiService.post('/posts', postData),
  updatePost: (id, postData) => apiService.put(`/posts/${id}`, postData),
  deletePost: (id) => apiService.delete(`/posts/${id}`),
};

export default api;