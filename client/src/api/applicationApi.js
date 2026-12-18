import axiosClient from './axiosClient';

export async function fetchApplications({
  search = '',
  status = 'All',
  startDate = '',
  endDate = '',
  sortBy = 'appliedDate',
  sortOrder = 'desc',
} = {}) {
  const params = {};
  if (search.trim()) {
    params.search = search.trim();
  }
  if (status && status !== 'All') {
    params.status = status;
  }
  if (startDate) {
    params.startDate = startDate;
  }
  if (endDate) {
    params.endDate = endDate;
  }
  if (sortBy) {
    params.sortBy = sortBy;
  }
  if (sortOrder) {
    params.sortOrder = sortOrder;
  }

  const { data } = await axiosClient.get('/applications', { params });
  return data.data;
}

export async function createApplication(payload) {
  const { data } = await axiosClient.post('/applications', payload);
  return data.data.application;
}

export async function updateApplication(id, payload) {
  const { data } = await axiosClient.put(`/applications/${id}`, payload);
  return data.data.application;
}

export async function deleteApplication(id) {
  const { data } = await axiosClient.delete(`/applications/${id}`);
  return data.data;
}
