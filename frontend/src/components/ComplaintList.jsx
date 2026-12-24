import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';

function ComplaintList({
  complaints,
  onStatusChange,
  onDelete,
  updatingId,
  deletingId,
}) {
  if (complaints.length === 0) {
    return (
      <div className="card empty-state">
        <h3>No complaints found</h3>
        <p>
          Try adjusting your roll number search or filters, or submit a new
          campus facility complaint.
        </p>
        <Link to="/submit" className="btn btn-primary">
          Submit a Complaint
        </Link>
      </div>
    );
  }

  return (
    <div className="card table-card">
      <div className="table-responsive">
        <table className="complaints-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Roll Number</th>
              <th>Category</th>
              <th>Location</th>
              <th>Status</th>
              <th>Submitted</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {complaints.map((complaint) => {
              const isUpdating = updatingId === complaint._id;
              const isDeleting = deletingId === complaint._id;
              const isBusy = isUpdating || isDeleting;

              return (
                <tr key={complaint._id}>
                  <td>
                    <div className="cell-primary">{complaint.studentName}</div>
                    <div className="cell-secondary">{complaint.email}</div>
                  </td>
                  <td>
                    <span className="roll-chip">{complaint.rollNumber}</span>
                  </td>
                  <td>{complaint.category}</td>
                  <td>{complaint.location}</td>
                  <td>
                    <StatusBadge status={complaint.status} />
                  </td>
                  <td>
                    {new Date(complaint.createdAt).toLocaleDateString('en-IN', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </td>
                  <td>
                    <div className="action-group">
                      <Link
                        to={`/complaints/${complaint._id}`}
                        className="btn btn-sm btn-outline"
                      >
                        View
                      </Link>
                      {complaint.status !== 'In Progress' && (
                        <button
                          type="button"
                          className="btn btn-sm btn-info"
                          disabled={isBusy}
                          onClick={() =>
                            onStatusChange(complaint._id, 'In Progress')
                          }
                        >
                          {isUpdating ? '...' : 'In Progress'}
                        </button>
                      )}
                      {complaint.status !== 'Resolved' && (
                        <button
                          type="button"
                          className="btn btn-sm btn-success"
                          disabled={isBusy}
                          onClick={() =>
                            onStatusChange(complaint._id, 'Resolved')
                          }
                        >
                          {isUpdating ? '...' : 'Resolve'}
                        </button>
                      )}
                      <button
                        type="button"
                        className="btn btn-sm btn-danger"
                        disabled={isBusy}
                        onClick={() => onDelete(complaint._id)}
                      >
                        {isDeleting ? 'Deleting...' : 'Delete'}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ComplaintList;
