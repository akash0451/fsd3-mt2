import { useState } from 'react';
import { Link } from 'react-router-dom';
import ComplaintForm from '../components/ComplaintForm';
import { createComplaint } from '../services/complaint.service';

function SubmitComplaint() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [createdComplaint, setCreatedComplaint] = useState(null);

  const handleCreateComplaint = async (formData) => {
    try {
      setIsSubmitting(true);
      setError('');
      setCreatedComplaint(null);
      const created = await createComplaint(formData);
      setCreatedComplaint(created);
      return true;
    } catch (err) {
      setError(err.message || 'Failed to submit complaint.');
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="page-section">
      <div className="page-header">
        <div>
          <h1>Submit a Facility Complaint</h1>
          <p className="page-subtitle">
            Report issues related to classrooms, labs, library, washrooms,
            electricity, internet, or other campus facilities.
          </p>
        </div>
        <Link to="/complaints" className="btn btn-outline">
          View All Complaints
        </Link>
      </div>

      {error && (
        <div className="alert alert-error" role="alert">
          {error}
        </div>
      )}

      {createdComplaint && (
        <div className="alert alert-success" role="status">
          <div>
            <strong>Complaint submitted successfully!</strong> Initial status:{' '}
            <strong>{createdComplaint.status}</strong> (Roll No:{' '}
            {createdComplaint.rollNumber})
          </div>
          <Link
            to={`/complaints/${createdComplaint._id}`}
            className="btn btn-sm btn-outline"
          >
            View Details
          </Link>
        </div>
      )}

      <ComplaintForm
        onSubmit={handleCreateComplaint}
        isSubmitting={isSubmitting}
      />
    </section>
  );
}

export default SubmitComplaint;
