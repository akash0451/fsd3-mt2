import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ComplaintList from '../components/ComplaintList';
import {
  COMPLAINT_CATEGORIES,
  COMPLAINT_STATUSES,
  deleteComplaint,
  getComplaints,
  updateComplaint,
} from '../services/complaint.service';

function Complaints() {
  const [complaints, setComplaints] = useState([]);
  const [searchRoll, setSearchRoll] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');
  const [updatingId, setUpdatingId] = useState('');
  const [deletingId, setDeletingId] = useState('');

  const fetchComplaints = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getComplaints({
        rollNumber: searchRoll,
        category: categoryFilter,
        status: statusFilter,
      });
      setComplaints(data);
    } catch (err) {
      setError(err.message || 'Failed to load complaints.');
    } finally {
      setLoading(false);
    }
  }, [searchRoll, categoryFilter, statusFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchComplaints();
    }, 200);
    return () => clearTimeout(timer);
  }, [fetchComplaints]);

  const handleStatusChange = async (id, nextStatus) => {
    try {
      setUpdatingId(id);
      setError('');
      setFeedback('');
      await updateComplaint(id, { status: nextStatus });
      setFeedback(`Complaint status updated to "${nextStatus}".`);
      await fetchComplaints();
    } catch (err) {
      setError(err.message || 'Failed to update complaint status.');
    } finally {
      setUpdatingId('');
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this complaint? This action cannot be undone.'
    );
    if (!confirmed) return;

    try {
      setDeletingId(id);
      setError('');
      setFeedback('');
      await deleteComplaint(id);
      setFeedback('Complaint deleted successfully.');
      await fetchComplaints();
    } catch (err) {
      setError(err.message || 'Failed to delete complaint.');
    } finally {
      setDeletingId('');
    }
  };

  const handleResetFilters = () => {
    setSearchRoll('');
    setCategoryFilter('All');
    setStatusFilter('All');
    setFeedback('');
  };

  return (
    <section className="page-section">
      <div className="page-header">
        <div>
          <h1>All Campus Complaints</h1>
          <p className="page-subtitle">
            Search by roll number, filter by category or status, update
            resolution status, or delete records.
          </p>
        </div>
        <Link to="/submit" className="btn btn-primary">
          + Submit Complaint
        </Link>
      </div>

      <div className="card filter-card">
        <div className="filter-grid">
          <div className="form-group">
            <label htmlFor="rollSearch">Search by Roll Number</label>
            <input
              id="rollSearch"
              type="text"
              value={searchRoll}
              onChange={(e) => setSearchRoll(e.target.value)}
              placeholder="Enter roll number..."
            />
          </div>

          <div className="form-group">
            <label htmlFor="categoryFilter">Filter by Category</label>
            <select
              id="categoryFilter"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="All">All Categories</option>
              {COMPLAINT_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="statusFilter">Filter by Status</label>
            <select
              id="statusFilter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              {COMPLAINT_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-reset-wrap">
            <button
              type="button"
              className="btn btn-outline"
              onClick={handleResetFilters}
            >
              Reset Filters
            </button>
          </div>
        </div>
      </div>

      {error && (
        <div className="alert alert-error" role="alert">
          {error}
        </div>
      )}

      {feedback && (
        <div className="alert alert-success" role="status">
          {feedback}
        </div>
      )}

      {loading ? (
        <div className="card loading-state">Loading complaints...</div>
      ) : (
        <ComplaintList
          complaints={complaints}
          onStatusChange={handleStatusChange}
          onDelete={handleDelete}
          updatingId={updatingId}
          deletingId={deletingId}
        />
      )}
    </section>
  );
}

export default Complaints;
