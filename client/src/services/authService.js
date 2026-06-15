import api from './api';

export async function register(payload) {
  const { data } = await api.post('/auth/register', payload);
  return data;
}

export async function login(payload) {
  const { data } = await api.post('/auth/login', payload);
  return data;
}

export async function getProfile() {
  const { data } = await api.get('/auth/profile');
  return data.user;
}

export async function logout() {
  const { data } = await api.post('/auth/logout');
  return data;
}
