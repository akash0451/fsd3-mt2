import { apiRequest } from './api';

export async function getDashboardStats() {
  const result = await apiRequest('/api/dashboard');
  const stats = result.data || result;
  return {
    totalComplaints: stats.totalComplaints ?? 0,
    pendingComplaints: stats.pendingComplaints ?? 0,
    inProgressComplaints: stats.inProgressComplaints ?? 0,
    resolvedComplaints: stats.resolvedComplaints ?? 0,
  };
}
