import { apiRequest } from './api';

export const COMPLAINT_CATEGORIES = [
  'Classroom',
  'Laboratory',
  'Library',
  'Washroom',
  'Electricity',
  'Internet',
  'Other',
];

export const COMPLAINT_STATUSES = ['Pending', 'In Progress', 'Resolved'];

export async function getComplaints(filters = {}) {
  const params = new URLSearchParams();
  if (filters.rollNumber && filters.rollNumber.trim()) {
    params.set('rollNumber', filters.rollNumber.trim());
  }
  if (filters.category && filters.category !== 'All') {
    params.set('category', filters.category);
  }
  if (filters.status && filters.status !== 'All') {
    params.set('status', filters.status);
  }

  const query = params.toString();
  const endpoint = query ? `/api/complaints?${query}` : '/api/complaints';
  const result = await apiRequest(endpoint);
  return result.data || [];
}

export async function getComplaintById(id) {
  const result = await apiRequest(`/api/complaints/${id}`);
  return result.data;
}

export async function createComplaint(complaintData) {
  const result = await apiRequest('/api/complaints', {
    method: 'POST',
    body: JSON.stringify(complaintData),
  });
  return result.data;
}

export async function updateComplaint(id, updates) {
  const result = await apiRequest(`/api/complaints/${id}`, {
    method: 'PUT',
    body: JSON.stringify(updates),
  });
  return result.data;
}

export async function deleteComplaint(id) {
  const result = await apiRequest(`/api/complaints/${id}`, {
    method: 'DELETE',
  });
  return result.data;
}
