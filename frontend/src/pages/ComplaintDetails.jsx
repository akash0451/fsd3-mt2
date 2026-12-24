import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge';
import {
  COMPLAINT_CATEGORIES,
  COMPLAINT_STATUSES,
  deleteComplaint,
  getComplaintById,
  updateComplaint,
} from '../services/complaint.service';

function ComplaintDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    studentName: '',
    rollNumber: '',
    email: '',
    category: 'Classroom',
    location: '',
    description: '',
  });

  const loadComplaint = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getComplaintById(id);
      setComplaint(data);
      setEditForm({
        studentName: data.studentName,
        rollNumber: data.rollNumber,
        email: data.email,
        category: data.category,
        location: data.location,
        description: data.description,
      });
    } catch (err) {
      setError(err.message || 'Failed to load complaint details.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadComplaint();
  }, [loadComplaint]);

  const handleStatusUpdate = async (newStatus) => {
    try {
      setIsUpdating(true);
      setError('');
      setFeedback('');
      const updated = await updateComplaint(id, { status: newStatus });
      setComplaint(updated);
      setFeedback(`Status successfully updated to "${updated.status}".`);
    } catch (err) {
      setError(err.message || 'Failed to update complaint status.');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleEditSubmit = async (event) => {
    event.preventDefault();
    try {
      setIsUpdating(true);
      setError('');
      setFeedback('');
      const updated = await updateComplaint(id, editForm);
      setComplaint(updated);
      setIsEditing(false);
      setFeedback('Complaint details updated successfully.');
    } catch (err) {
      setError(err.message || 'Failed to update complaint details.');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this complaint?'
    );
    if (!confirmed) return;

    try {
      setIsDeleting(true);
      setError('');
      await deleteComplaint(id);
      navigate('/complaints');
    } catch (err) {
      setError(err.message || 'Failed to delete complaint.');
      setIsDeleting(false);
    }
  };

  if (loading) {
    return (
      <section className="page-section">
        <div className="card loading-state">Loading complaint details...</div>
      </section>
    );
  }

  if (error && !complaint) {
    return (
      <section className="page-section">
        <div className="alert alert-error" role="alert">
          {error}
        </div>
        <Link to="/complaints" className="btn btn-outline">
          ← Back to All Complaints
        </Link>
      </section>
    );
  }

  return (
    <section className="page-section">
      <div className="page-header">
        <div>
          <Link to="/complaints" className="text-link back-link">
            ← Back to All Complaints
          </Link>
          <h1>Complaint Details</h1>
          <p className="page-subtitle">Complaint ID: {complaint._id}</p>
        </div>
        <div className="header-actions">
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => setIsEditing((prev) => !prev)}
            disabled={isUpdating || isDeleting}
          >
            {isEditing ? 'Cancel Edit' : 'Edit Details'}
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={handleDelete}
            disabled={isUpdating || isDeleting}
          >
            {isDeleting ? 'Deleting...' : 'Delete Complaint'}
          </button>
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

      <div className="card details-card">
        <div className="details-top">
          <div>
            <span className="details-category">{complaint.category}</span>
            <h2>{complaint.location}</h2>
          </div>
          <StatusBadge status={complaint.status} />
        </div>

        {isEditing ? (
          <form className="edit-form" onSubmit={handleEditSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="editStudentName">Student Name</label>
                <input
                  id="editStudentName"
                  type="text"
                  value={editForm.studentName}
                  onChange={(e) =>
                    setEditForm((p) => ({ ...p, studentName: e.target.value }))
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="editRollNumber">Roll Number</label>
                <input
                  id="editRollNumber"
                  type="text"
                  value={editForm.rollNumber}
                  onChange={(e) =>
                    setEditForm((p) => ({ ...p, rollNumber: e.target.value }))
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="editEmail">Email</label>
                <input
                  id="editEmail"
                  type="email"
                  value={editForm.email}
                  onChange={(e) =>
                    setEditForm((p) => ({ ...p, email: e.target.value }))
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="editCategory">Category</label>
                <select
                  id="editCategory"
                  value={editForm.category}
                  onChange={(e) =>
                    setEditForm((p) => ({ ...p, category: e.target.value }))
                  }
                >
                  {COMPLAINT_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group form-group-full">
                <label htmlFor="editLocation">Location</label>
                <input
                  id="editLocation"
                  type="text"
                  value={editForm.location}
                  onChange={(e) =>
                    setEditForm((p) => ({ ...p, location: e.target.value }))
                  }
                  required
                />
              </div>
              <div className="form-group form-group-full">
                <label htmlFor="editDescription">Description</label>
                <textarea
                  id="editDescription"
                  rows="4"
                  value={editForm.description}
                  onChange={(e) =>
                    setEditForm((p) => ({ ...p, description: e.target.value }))
                  }
                  required
                />
              </div>
            </div>
            <div className="form-actions">
              <span />
              <button
                type="submit"
                className="btn btn-primary"
                disabled={isUpdating}
              >
                {isUpdating ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        ) : (
          <div className="details-grid">
            <div className="detail-item">
              <span className="detail-label">Student Name</span>
              <span className="detail-value">{complaint.studentName}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Roll Number</span>
              <span className="detail-value">{complaint.rollNumber}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Email</span>
              <span className="detail-value">{complaint.email}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Facility Category</span>
              <span className="detail-value">{complaint.category}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Submitted On</span>
              <span className="detail-value">
                {new Date(complaint.createdAt).toLocaleString('en-IN')}
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Last Updated</span>
              <span className="detail-value">
                {new Date(complaint.updatedAt).toLocaleString('en-IN')}
              </span>
            </div>
            <div className="detail-item detail-full">
              <span className="detail-label">Description</span>
              <p className="detail-description">{complaint.description}</p>
            </div>
          </div>
        )}

        <div className="status-update-panel">
          <div>
            <h3>Update Complaint Status</h3>
            <p className="page-subtitle">
              Transition this complaint between Pending, In Progress, and
              Resolved.
            </p>
          </div>
          <div className="status-buttons">
            {COMPLAINT_STATUSES.map((statusOption) => {
              const isCurrent = complaint.status === statusOption;
              const btnVariant =
                statusOption === 'Resolved'
                  ? 'btn-success'
                  : statusOption === 'In Progress'
                    ? 'btn-info'
                    : 'btn-outline';

              return (
                <button
                  key={statusOption}
                  type="button"
                  className={`btn ${isCurrent ? 'btn-primary' : btnVariant}`}
                  disabled={isCurrent || isUpdating || isDeleting}
                  onClick={() => handleStatusUpdate(statusOption)}
                >
                  {isCurrent ? `Current: ${statusOption}` : `Mark ${statusOption}`}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ComplaintDetails;
