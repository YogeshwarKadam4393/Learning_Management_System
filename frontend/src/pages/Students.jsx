import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Loading from '../components/Loading.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import {
  createStudent,
  deleteStudent,
  getStudents,
  updateStudent
} from '../services/api.js';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: ''
};

function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [editingId, setEditingId] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [actionSuccess, setActionSuccess] = useState('');
  const [actionError, setActionError] = useState('');

  const fetchStudents = async () => {
    setLoading(true);
    setLoadError('');
    try {
      const data = await getStudents();
      setStudents(Array.isArray(data) ? data : []);
    } catch (err) {
      const message =
        err.response?.data?.message ||
        'Unable to load students. Please make sure the backend server is running.';
      setLoadError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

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
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedPhone = formData.phone.trim();

    if (!trimmedName) {
      errors.name = 'Student name is required.';
    } else if (trimmedName.length > 100) {
      errors.name = 'Student name must not exceed 100 characters.';
    }

    if (!trimmedEmail) {
      errors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errors.email = 'Please provide a valid email address.';
    } else if (trimmedEmail.length > 150) {
      errors.email = 'Email must not exceed 150 characters.';
    }

    if (!trimmedPhone) {
      errors.phone = 'Phone number is required.';
    } else if (trimmedPhone.length < 10 || trimmedPhone.length > 15) {
      errors.phone = 'Phone number must be between 10 and 15 characters.';
    }

    return errors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) {
      return;
    }

    setActionSuccess('');
    setActionError('');

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim()
    };

    try {
      if (editingId !== null) {
        const updated = await updateStudent(editingId, payload);
        setActionSuccess(
          `Student "${updated.name}" (ID: ${updated.id}) updated successfully.`
        );
      } else {
        const created = await createStudent(payload);
        setActionSuccess(
          `Student "${created.name}" (ID: ${created.id}) added successfully.`
        );
      }
      setFormData(INITIAL_FORM);
      setEditingId(null);
      await fetchStudents();
    } catch (err) {
      const message =
        err.response?.data?.message ||
        'Unable to save student. Please try again.';
      setActionError(message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (student) => {
    setEditingId(student.id);
    setFormData({
      name: student.name,
      email: student.email,
      phone: student.phone
    });
    setFieldErrors({});
    setActionSuccess('');
    setActionError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData(INITIAL_FORM);
    setFieldErrors({});
    setActionError('');
  };

  const handleDelete = async (student) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete student "${student.name}" (ID: ${student.id})?`
    );
    if (!confirmed) {
      return;
    }

    setActionSuccess('');
    setActionError('');
    setDeletingId(student.id);

    try {
      await deleteStudent(student.id);
      if (editingId === student.id) {
        handleCancelEdit();
      }
      setActionSuccess(
        `Student "${student.name}" (ID: ${student.id}) deleted successfully.`
      );
      await fetchStudents();
    } catch (err) {
      const message =
        err.response?.data?.message ||
        'Unable to delete student. Please try again.';
      setActionError(message);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section className="page-section">
      <div className="page-header">
        <div>
          <h1 className="page-title">Students Management</h1>
          <p className="page-subtitle">
            Add, update, or remove students and enroll them in courses.
          </p>
        </div>
        {!loading && !loadError && (
          <span className="count-badge">{students.length} Student(s)</span>
        )}
      </div>

      <div className="card form-card">
        <div className="form-header-row">
          <h2 className="section-heading">
            {editingId !== null
              ? `Edit Student (ID: ${editingId})`
              : 'Add New Student'}
          </h2>
          {editingId !== null && (
            <span className="editing-badge">Editing Mode</span>
          )}
        </div>

        {actionSuccess && (
          <div className="alert alert-success" role="status">
            <strong>Success:</strong> {actionSuccess}
          </div>
        )}

        {actionError && <ErrorMessage message={actionError} />}

        <form className="course-form" onSubmit={handleSubmit} noValidate>
          <div className="form-row-three">
            <div className="form-group">
              <label htmlFor="name" className="form-label">
                Full Name <span className="required-mark">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                className={`form-input ${fieldErrors.name ? 'input-error' : ''}`}
                placeholder="e.g., Priya Verma"
                maxLength={100}
                value={formData.name}
                onChange={handleChange}
              />
              {fieldErrors.name && (
                <span className="field-error">{fieldErrors.name}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email <span className="required-mark">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className={`form-input ${fieldErrors.email ? 'input-error' : ''}`}
                placeholder="e.g., priya@example.com"
                maxLength={150}
                value={formData.email}
                onChange={handleChange}
              />
              {fieldErrors.email && (
                <span className="field-error">{fieldErrors.email}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="phone" className="form-label">
                Phone <span className="required-mark">*</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                className={`form-input ${fieldErrors.phone ? 'input-error' : ''}`}
                placeholder="e.g., 9876543210"
                maxLength={15}
                value={formData.phone}
                onChange={handleChange}
              />
              {fieldErrors.phone && (
                <span className="field-error">{fieldErrors.phone}</span>
              )}
            </div>
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
            >
              {submitting
                ? editingId !== null
                  ? 'Updating...'
                  : 'Adding...'
                : editingId !== null
                ? 'Update Student'
                : 'Add Student'}
            </button>
            {editingId !== null ? (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleCancelEdit}
                disabled={submitting}
              >
                Cancel Edit
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleCancelEdit}
                disabled={submitting}
              >
                Clear
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="card list-card">
        <div className="list-card-header">
          <h2 className="section-heading">Registered Students</h2>
          <Link to="/courses" className="inline-link-blue">
            Go to Courses to Enroll →
          </Link>
        </div>

        {loading && <Loading message="Loading students..." />}

        {!loading && loadError && <ErrorMessage message={loadError} />}

        {!loading && !loadError && students.length === 0 && (
          <div className="state-box empty-box">
            <h2>No students registered yet</h2>
            <p>Use the form above to add your first student.</p>
          </div>
        )}

        {!loading && !loadError && students.length > 0 && (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.id}>
                    <td>#{student.id}</td>
                    <td className="font-semibold">{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.phone}</td>
                    <td>
                      <div className="table-actions">
                        <Link
                          to={`/my-enrollments?studentId=${student.id}`}
                          className="btn btn-secondary btn-sm"
                        >
                          Enrollments
                        </Link>
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={() => handleEdit(student)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(student)}
                          disabled={deletingId === student.id}
                        >
                          {deletingId === student.id ? 'Deleting...' : 'Delete'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

export default Students;
