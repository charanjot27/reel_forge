import axios from 'axios';

const api = axios.create({
  baseURL: '/api/v1',
  headers: { 'Content-Type': 'application/json' },
});

// Attach auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('hooklab_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle 401
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('hooklab_token');
      localStorage.removeItem('hooklab_user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// Auth
export const authAPI = {
  login: (data) => api.post('/auth/login', data),
  signup: (data) => api.post('/auth/signup', data),
  me: () => api.get('/auth/me'),
};

// Categories
export const categoriesAPI = {
  list: () => api.get('/categories'),
  subcategories: (categoryId) => api.get(`/categories/${categoryId}/subcategories`),
};

// Reels
export const reelsAPI = {
  search: (data) => api.post('/reels/search', data),
  trending: (params) => api.get('/reels/trending', { params }),
  getById: (id) => api.get(`/reels/${id}`),
  save: (reelId) => api.post(`/reels/${reelId}/save`),
  unsave: (reelId) => api.delete(`/reels/${reelId}/save`),
  saved: () => api.get('/reels/saved'),
};

// Scripts
export const scriptsAPI = {
  generate: (data) => api.post('/scripts/generate', data),
  list: () => api.get('/scripts'),
  getById: (id) => api.get(`/scripts/${id}`),
  update: (id, data) => api.put(`/scripts/${id}`, data),
  delete: (id) => api.delete(`/scripts/${id}`),
};

// Trends
export const trendsAPI = {
  daily: () => api.get('/trends/daily'),
  byCategory: (category) => api.get(`/trends/category/${category}`),
  audios: (params) => api.get('/trends/audios', { params }),
  hashtags: (data) => api.post('/trends/hashtags', data),
};

// Teams
export const teamsAPI = {
  create: (data) => api.post('/teams', data),
  list: () => api.get('/teams'),
  getById: (id) => api.get(`/teams/${id}`),
  invite: (teamId, data) => api.post(`/teams/${teamId}/invite`, data),
  ideas: (teamId) => api.get(`/teams/${teamId}/ideas`),
  addIdea: (teamId, data) => api.post(`/teams/${teamId}/ideas`, data),
  commentOnIdea: (teamId, ideaId, data) =>
    api.post(`/teams/${teamId}/ideas/${ideaId}/comments`, data),
};

export default api;
