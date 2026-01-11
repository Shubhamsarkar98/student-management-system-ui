import api from './api';

export const loginApi = (payload) => {
  return api.post('/auth/login', payload);
};

export const registerApi = (payload) => {
  return api.post('/auth/register', payload);
};