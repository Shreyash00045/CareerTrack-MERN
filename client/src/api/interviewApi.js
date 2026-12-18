import axiosClient from './axiosClient';

export async function fetchInterviews({ search = '', status = 'All' } = {}) {
  const params = {};
  if (search.trim()) {
    params.search = search.trim();
  }
  if (status && status !== 'All') {
    params.status = status;
  }

  const { data } = await axiosClient.get('/interviews', { params });
  return data.data;
}

export async function createInterview(payload) {
  const { data } = await axiosClient.post('/interviews', payload);
  return data.data.interview;
}

export async function updateInterview(id, payload) {
  const { data } = await axiosClient.put(`/interviews/${id}`, payload);
  return data.data.interview;
}

export async function deleteInterview(id) {
  const { data } = await axiosClient.delete(`/interviews/${id}`);
  return data.data;
}
