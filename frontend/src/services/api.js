import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const getAllMembers = () => api.get('/members');
export const getMemberById = (id) => api.get(`/members/${id}`);
export const addMember = (data) => api.post('/members', data);
export const updateMember = (id, data) => api.put(`/members/${id}`, data);
export const deleteMember = (id) => api.delete(`/members/${id}`);
export const searchMembers = (query) => api.get(`/members/search?query=${query}`);
export const getStats = () => api.get('/members/stats');

export const getAllPlans = () => api.get('/plans');
export const getActivePlans = () => api.get('/plans/active');
export const getPlanById = (id) => api.get(`/plans/${id}`);
export const createPlan = (data) => api.post('/plans', data);
export const updatePlan = (id, data) => api.put(`/plans/${id}`, data);
export const deletePlan = (id) => api.delete(`/plans/${id}`);

export const transferMembership = (data) => api.post('/transfers', data);
export const getAllTransfers = () => api.get('/transfers');
export const getTransfersByMember = (memberId) => api.get(`/transfers/member/${memberId}`);
export const getTransferById = (id) => api.get(`/transfers/${id}`);