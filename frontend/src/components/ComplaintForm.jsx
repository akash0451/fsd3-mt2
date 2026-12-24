import { useState } from 'react';
import { COMPLAINT_CATEGORIES } from '../services/complaint.service';

const INITIAL_FORM_STATE = {
  studentName: '',
  rollNumber: '',
  email: '',
  category: 'Classroom',
  location: '',
  description: '',
};

function ComplaintForm({ onSubmit, isSubmitting = false }) {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [validationError, setValidationError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (validationError) setValidationError('');
  };

  const validate = () => {
    if (formData.studentName.trim().length < 2) {
      return 'Student name must be at least 2 characters.';
    }
    if (!formData.rollNumber.trim()) {
      return 'Roll number is required.';
    }
    if (!/^\S+@\S+\.\S+$/.test(formData.email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (!COMPLAINT_CATEGORIES.includes(formData.category)) {
      return 'Please select a valid complaint category.';
    }
    if (formData.location.trim().length < 2) {
      return 'Location must be at least 2 characters.';
    }
    if (formData.description.trim().length < 5) {
      return 'Description must be at least 5 characters.';
    }
    return '';
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const errorMsg = validate();
    if (errorMsg) {
      setValidationError(errorMsg);
      return;
    }

    const succeeded = await onSubmit({
      studentName: formData.studentName.trim(),
      rollNumber: formData.rollNumber.trim(),
      email: formData.email.trim(),
      category: formData.category,
      location: formData.location.trim(),
      description: formData.description.trim(),
    });

    if (succeeded) {
      setFormData(INITIAL_FORM_STATE);
    }
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit} noValidate>
      {validationError && (
        <div className="alert alert-error" role="alert">
          {validationError}
        </div>
      )}

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="studentName">Student Name</label>
          <input
            id="studentName"
            name="studentName"
            type="text"
            value={formData.studentName}
            onChange={handleChange}
            placeholder="e.g., Akash Gupta"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="rollNumber">Roll Number</label>
          <input
            id="rollNumber"
            name="rollNumber"
            type="text"
            value={formData.rollNumber}
            onChange={handleChange}
            placeholder="e.g., 2500320100122"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="e.g., student@campus.edu"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Facility Category</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            {COMPLAINT_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group form-group-full">
          <label htmlFor="location">Location</label>
          <input
            id="location"
            name="location"
            type="text"
            value={formData.location}
            onChange={handleChange}
            placeholder="e.g., Academic Block B, Room 204 / Main Library 2nd Floor"
            required
          />
        </div>

        <div className="form-group form-group-full">
          <label htmlFor="description">Complaint Description</label>
          <textarea
            id="description"
            name="description"
            rows="4"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe the facility issue clearly..."
            required
          />
        </div>
      </div>

      <div className="form-actions">
        <p className="form-note">
          New complaints are automatically initialized with status{' '}
          <strong>Pending</strong>.
        </p>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Submitting...' : 'Submit Complaint'}
        </button>
      </div>
    </form>
  );
}

export default ComplaintForm;
