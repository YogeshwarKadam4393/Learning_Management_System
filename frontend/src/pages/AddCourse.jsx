import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ErrorMessage from '../components/ErrorMessage.jsx';
import { createCourse } from '../services/api.js';

const INITIAL_FORM = {
  title: '',
  description: '',
  instructor: '',
  durationHours: '',
  price: ''
};

function AddCourse() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [createdCourse, setCreatedCourse] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const errors = {};

    const trimmedTitle = formData.title.trim();
    if (!trimmedTitle) {
      errors.title = 'Course title is required.';
    } else if (trimmedTitle.length > 150) {
      errors.title = 'Course title must not exceed 150 characters.';
    }

    if (!formData.description.trim()) {
      errors.description = 'Course description is required.';
    }

    const trimmedInstructor = formData.instructor.trim();
    if (!trimmedInstructor) {
      errors.instructor = 'Instructor name is required.';
    } else if (trimmedInstructor.length > 100) {
      errors.instructor = 'Instructor name must not exceed 100 characters.';
    }

    const durationValue = Number(formData.durationHours);
    if (formData.durationHours === '' || Number.isNaN(durationValue)) {
      errors.durationHours = 'Duration hours is required.';
    } else if (!Number.isInteger(durationValue) || durationValue <= 0) {
      errors.durationHours = 'Duration hours must be a positive whole number.';
    }

    const priceValue = Number(formData.price);
    if (formData.price === '' || Number.isNaN(priceValue)) {
      errors.price = 'Price is required.';
    } else if (priceValue < 0) {
      errors.price = 'Price must be 0 or greater.';
    }

    return errors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) {
      return;
    }

    setSubmitError('');
    setCreatedCourse(null);

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    const payload = {
      title: formData.title.trim(),
      description: formData.description.trim(),
      instructor: formData.instructor.trim(),
      durationHours: Number(formData.durationHours),
      price: Number(formData.price)
    };

    try {
      const savedCourse = await createCourse(payload);
      setCreatedCourse(savedCourse);
      setFormData(INITIAL_FORM);
    } catch (err) {
      const message =
        err.response?.data?.message ||
        'Unable to add course. Please make sure the backend server is running.';
      setSubmitError(message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setFieldErrors({});
    setSubmitError('');
    setCreatedCourse(null);
  };

  return (
    <section className="page-section">
      <button
        type="button"
        className="back-link"
        onClick={() => navigate('/courses')}
      >
        ← Back to Courses
      </button>

      <div className="page-header">
        <div>
          <h1 className="page-title">Add New Course</h1>
          <p className="page-subtitle">
            Create a new course to make it available for student enrollment.
          </p>
        </div>
      </div>

      <div className="card form-card">
        {createdCourse && (
          <div className="alert alert-success" role="status">
            <strong>Success:</strong> Course &ldquo;{createdCourse.title}&rdquo;
            has been added (ID: {createdCourse.id}).{' '}
            <Link to={`/courses/${createdCourse.id}`} className="inline-link">
              View Course
            </Link>{' '}
            or{' '}
            <Link to="/courses" className="inline-link">
              Go to Course List
            </Link>
          </div>
        )}

        {submitError && <ErrorMessage message={submitError} />}

        <form className="course-form" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="title" className="form-label">
              Course Title <span className="required-mark">*</span>
            </label>
            <input
              id="title"
              name="title"
              type="text"
              className={`form-input ${fieldErrors.title ? 'input-error' : ''}`}
              placeholder="e.g., Java Full Stack Development"
              maxLength={150}
              value={formData.title}
              onChange={handleChange}
            />
            {fieldErrors.title && (
              <span className="field-error">{fieldErrors.title}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="instructor" className="form-label">
              Instructor Name <span className="required-mark">*</span>
            </label>
            <input
              id="instructor"
              name="instructor"
              type="text"
              className={`form-input ${
                fieldErrors.instructor ? 'input-error' : ''
              }`}
              placeholder="e.g., Rahul Sharma"
              maxLength={100}
              value={formData.instructor}
              onChange={handleChange}
            />
            {fieldErrors.instructor && (
              <span className="field-error">{fieldErrors.instructor}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="description" className="form-label">
              Course Description <span className="required-mark">*</span>
            </label>
            <textarea
              id="description"
              name="description"
              rows="4"
              className={`form-input form-textarea ${
                fieldErrors.description ? 'input-error' : ''
              }`}
              placeholder="Describe what students will learn in this course..."
              value={formData.description}
              onChange={handleChange}
            />
            {fieldErrors.description && (
              <span className="field-error">{fieldErrors.description}</span>
            )}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="durationHours" className="form-label">
                Duration (Hours) <span className="required-mark">*</span>
              </label>
              <input
                id="durationHours"
                name="durationHours"
                type="number"
                min="1"
                step="1"
                className={`form-input ${
                  fieldErrors.durationHours ? 'input-error' : ''
                }`}
                placeholder="e.g., 120"
                value={formData.durationHours}
                onChange={handleChange}
              />
              {fieldErrors.durationHours && (
                <span className="field-error">{fieldErrors.durationHours}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="price" className="form-label">
                Price (₹) <span className="required-mark">*</span>
              </label>
              <input
                id="price"
                name="price"
                type="number"
                min="0"
                step="0.01"
                className={`form-input ${fieldErrors.price ? 'input-error' : ''}`}
                placeholder="e.g., 4999 (0 for Free)"
                value={formData.price}
                onChange={handleChange}
              />
              {fieldErrors.price && (
                <span className="field-error">{fieldErrors.price}</span>
              )}
            </div>
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="btn btn-primary btn-lg"
              disabled={submitting}
            >
              {submitting ? 'Adding Course...' : 'Add Course'}
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-lg"
              onClick={handleReset}
              disabled={submitting}
            >
              Clear Form
            </button>
            <Link to="/courses" className="btn btn-secondary btn-lg">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </section>
  );
}

export default AddCourse;
