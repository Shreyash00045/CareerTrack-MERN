import axiosClient from './axiosClient';

export async function registerUser(payload) {
  const { data } = await axiosClient.post('/auth/register', payload);
  return data.data;
}

export async function loginUser(payload) {
  const { data } = await axiosClient.post('/auth/login', payload);
  return data.data;
}

export async function fetchCurrentUser() {
  const { data } = await axiosClient.get('/auth/me');
  return data.data.user;
}

export async function updateUserProfile(payload) {
  const { data } = await axiosClient.put('/auth/profile', payload);
  return data.data.user;
}

export async function changeUserPassword(payload) {
  const { data } = await axiosClient.put('/auth/password', payload);
  return data;
}
