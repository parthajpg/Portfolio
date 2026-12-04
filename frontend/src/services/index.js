import api from './api';

export const authService = {
  login: async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    if (data.token) {
      localStorage.setItem('portfolio_token', data.token);
      localStorage.setItem('portfolio_admin', JSON.stringify(data.admin));
    }
    return data;
  },

  logout: async () => {
    await api.post('/auth/logout');
    localStorage.removeItem('portfolio_token');
    localStorage.removeItem('portfolio_admin');
  },

  getMe: async () => {
    const { data } = await api.get('/auth/me');
    return data.admin;
  },

  isAuthenticated: () => {
    return !!localStorage.getItem('portfolio_token');
  },

  getStoredAdmin: () => {
    const admin = localStorage.getItem('portfolio_admin');
    return admin ? JSON.parse(admin) : null;
  }
};

export const projectService = {
  getAll: async (params = {}) => {
    const { data } = await api.get('/projects', { params });
    return data;
  },

  getById: async (id) => {
    const { data } = await api.get(`/projects/${id}`);
    return data.project;
  },

  create: async (projectData) => {
    const { data } = await api.post('/projects', projectData);
    return data.project;
  },

  update: async (id, projectData) => {
    const { data } = await api.put(`/projects/${id}`, projectData);
    return data.project;
  },

  delete: async (id) => {
    const { data } = await api.delete(`/projects/${id}`);
    return data;
  },

  getStats: async () => {
    const { data } = await api.get('/projects/admin/stats');
    return data;
  }
};
