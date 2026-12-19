import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Loading from '../components/Loading.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import { enrollStudent, getCourseById, getStudents } from '../services/api.js';

function formatPrice(price) {
  const numericPrice = Number(price);
  if (Number.isNaN(numericPrice)) {
    return '₹0';
  }
  if (numericPrice === 0) {
    return 'Free';
  }
  return `₹${numericPrice.toLocaleString('en-IN')}`;
}

function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [students, setStudents] = useState([]);
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [enrolling, setEnrolling] = useState(false);
  const [enrollSuccess, setEnrollSuccess] = useState('');
  const [enrollError, setEnrollError] = useState('');

  useEffect(() => {
    let isMounted = true;

    const fetchPageData = async () => {
      setLoading(true);
      setError('');
      setEnrollSuccess('');
      setEnrollError('');

      try {
        const [courseData, studentList] = await Promise.all([
          getCourseById(id),
          getStudents()
        ]);

        if (!isMounted) {
          return;
        }

        const safeStudents = Array.isArray(studentList) ? studentList : [];
        setCourse(courseData);
        setStudents(safeStudents);

        if (safeStudents.length > 0) {
          setSelectedStudentId(String(safeStudents[0].id));
        } else {
          setSelectedStudentId('');
        }
      } catch (err) {
        if (!isMounted) {
          return;
        }
        const message =
          err.response?.data?.message ||
          'Failed to load course details. Please try again.';
        setError(message);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchPageData();

    return () => {
      isMounted = false;
    };
  }, [id]);

  const selectedStudent = students.find(
    (student) => String(student.id) === String(selectedStudentId)
  );

  const handleEnroll = async () => {
    if (enrolling || !course) {
      return;
    }

    if (!selectedStudentId) {
      setEnrollError('Please select a student to enroll.');
      return;
    }

    setEnrolling(true);
    setEnrollSuccess('');
    setEnrollError('');

    try {
      const response = await enrollStudent(Number(selectedStudentId), course.id);
      const studentLabel = selectedStudent
        ? `${selectedStudent.name} (ID: ${response.studentId})`
        : `Student ID ${response.studentId}`;

      setEnrollSuccess(
        `Successfully enrolled ${studentLabel} in "${response.courseTitle}" on ${response.enrollmentDate}.`
      );
    } catch (err) {
      const status = err.response?.status;
      const backendMessage = err.response?.data?.message;

      if (status === 409) {
        setEnrollError('Already enrolled');
      } else {
        setEnrollError(
          backendMessage || 'Enrollment failed. Please try again later.'
        );
      }
    } finally {
      setEnrolling(false);
    }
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

      {loading && <Loading message="Loading course details..." />}

      {!loading && error && (
        <div className="state-stack">
          <ErrorMessage message={error} />
          <Link to="/courses" className="btn btn-secondary">
            Browse Courses
          </Link>
        </div>
      )}

      {!loading && !error && !course && (
        <div className="state-box empty-box">
          <h2>Course not found</h2>
          <p>The requested course could not be found.</p>
          <Link to="/courses" className="btn btn-secondary">
            Back to Courses
          </Link>
        </div>
      )}

      {!loading && !error && course && (
        <div className="card details-card">
          <div className="details-header">
            <h1 className="details-title">{course.title}</h1>
          </div>

          <p className="details-description">{course.description}</p>

          <div className="details-info-grid">
            <div className="info-item">
              <span className="info-label">Instructor</span>
              <span className="info-value">{course.instructor}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Duration</span>
              <span className="info-value">{course.durationHours} hours</span>
            </div>
            <div className="info-item">
              <span className="info-label">Price</span>
              <span className="info-value price-highlight">
                {formatPrice(course.price)}
              </span>
            </div>
          </div>

          <div className="select-panel">
            {students.length === 0 ? (
              <div className="no-students-row">
                <p>
                  No students are registered yet. Add a student first to enroll
                  in this course.
                </p>
                <Link to="/students" className="btn btn-primary">
                  + Add Student
                </Link>
              </div>
            ) : (
              <div className="form-group">
                <label htmlFor="studentSelect" className="form-label">
                  Select Student to Enroll
                </label>
                <select
                  id="studentSelect"
                  className="form-input form-select"
                  value={selectedStudentId}
                  onChange={(event) => {
                    setSelectedStudentId(event.target.value);
                    setEnrollSuccess('');
                    setEnrollError('');
                  }}
                >
                  {students.map((student) => (
                    <option key={student.id} value={String(student.id)}>
                      {student.name} (ID: {student.id} — {student.email})
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {enrollSuccess && (
            <div className="alert alert-success" role="status">
              <strong>Success:</strong> {enrollSuccess}{' '}
              <Link
                to={`/my-enrollments?studentId=${selectedStudentId}`}
                className="inline-link"
              >
                View Enrollments
              </Link>
            </div>
          )}

          {enrollError && (
            <div className="alert alert-error" role="alert">
              <strong>Notice:</strong> {enrollError}
            </div>
          )}

          <div className="details-actions">
            <button
              type="button"
              className="btn btn-primary btn-lg"
              onClick={handleEnroll}
              disabled={enrolling || students.length === 0}
            >
              {enrolling ? 'Enrolling...' : 'Enroll Now'}
            </button>
            <Link
              to={
                selectedStudentId
                  ? `/my-enrollments?studentId=${selectedStudentId}`
                  : '/my-enrollments'
              }
              className="btn btn-secondary btn-lg"
            >
              View Student Enrollments
            </Link>
            <Link to="/students" className="btn btn-secondary btn-lg">
              Manage Students
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}

export default CourseDetails;
