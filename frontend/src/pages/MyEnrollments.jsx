import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Loading from '../components/Loading.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import { getStudentEnrollments, getStudents } from '../services/api.js';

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

function MyEnrollments() {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryStudentId = searchParams.get('studentId') || '';

  const [students, setStudents] = useState([]);
  const [selectedStudentId, setSelectedStudentId] = useState(queryStudentId);
  const [enrollments, setEnrollments] = useState([]);
  const [loadingStudents, setLoadingStudents] = useState(true);
  const [loadingEnrollments, setLoadingEnrollments] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    const fetchStudents = async () => {
      setLoadingStudents(true);
      setError('');

      try {
        const data = await getStudents();
        if (!isMounted) {
          return;
        }
        const safeStudents = Array.isArray(data) ? data : [];
        setStudents(safeStudents);

        if (safeStudents.length === 0) {
          setSelectedStudentId('');
          return;
        }

        const matched = safeStudents.find(
          (student) => String(student.id) === String(queryStudentId)
        );
        const nextStudentId = matched
          ? String(matched.id)
          : String(safeStudents[0].id);

        setSelectedStudentId(nextStudentId);
      } catch (err) {
        if (!isMounted) {
          return;
        }
        const message =
          err.response?.data?.message ||
          'Unable to load students. Please make sure the backend server is running.';
        setError(message);
      } finally {
        if (isMounted) {
          setLoadingStudents(false);
        }
      }
    };

    fetchStudents();

    return () => {
      isMounted = false;
    };
  }, [queryStudentId]);

  useEffect(() => {
    if (!selectedStudentId) {
      setEnrollments([]);
      return;
    }

    let isMounted = true;

    const fetchEnrollments = async () => {
      setLoadingEnrollments(true);
      setError('');

      try {
        const data = await getStudentEnrollments(Number(selectedStudentId));
        if (isMounted) {
          setEnrollments(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (!isMounted) {
          return;
        }
        const message =
          err.response?.data?.message ||
          'Unable to load student enrollments. Please try again later.';
        setError(message);
      } finally {
        if (isMounted) {
          setLoadingEnrollments(false);
        }
      }
    };

    fetchEnrollments();

    return () => {
      isMounted = false;
    };
  }, [selectedStudentId]);

  const handleStudentChange = (event) => {
    const nextId = event.target.value;
    setSelectedStudentId(nextId);
    if (nextId) {
      setSearchParams({ studentId: nextId });
    }
  };

  const selectedStudent = students.find(
    (student) => String(student.id) === String(selectedStudentId)
  );

  return (
    <section className="page-section">
      <div className="page-header">
        <div>
          <h1 className="page-title">My Enrollments</h1>
          <p className="page-subtitle">
            Select a student to view their enrolled courses.
          </p>
        </div>
        {!loadingStudents && !loadingEnrollments && !error && selectedStudentId && (
          <span className="count-badge">
            {enrollments.length} Enrolled Course(s)
          </span>
        )}
      </div>

      {loadingStudents && <Loading message="Loading students..." />}

      {!loadingStudents && error && <ErrorMessage message={error} />}

      {!loadingStudents && !error && students.length === 0 && (
        <div className="state-box empty-box">
          <h2>No students registered yet</h2>
          <p>Add a student first so you can enroll them and track courses.</p>
          <Link to="/students" className="btn btn-primary">
            + Add Student
          </Link>
        </div>
      )}

      {!loadingStudents && students.length > 0 && (
        <div className="card select-panel-card">
          <div className="form-group">
            <label htmlFor="enrollmentStudentSelect" className="form-label">
              Viewing Enrollments For
            </label>
            <select
              id="enrollmentStudentSelect"
              className="form-input form-select"
              value={selectedStudentId}
              onChange={handleStudentChange}
            >
              {students.map((student) => (
                <option key={student.id} value={String(student.id)}>
                  {student.name} (ID: {student.id} — {student.email})
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {!loadingStudents && loadingEnrollments && (
        <Loading message="Loading student enrollments..." />
      )}

      {!loadingStudents &&
        !loadingEnrollments &&
        !error &&
        students.length > 0 &&
        enrollments.length === 0 && (
          <div className="state-box empty-box">
            <h2>No enrollments yet</h2>
            <p>
              {selectedStudent ? selectedStudent.name : 'This student'} has not
              enrolled in any courses yet.
            </p>
            <Link to="/courses" className="btn btn-primary">
              Browse Courses
            </Link>
          </div>
        )}

      {!loadingStudents &&
        !loadingEnrollments &&
        !error &&
        enrollments.length > 0 && (
          <div className="card-grid">
            {enrollments.map((item) => (
              <article key={item.enrollmentId} className="card enrollment-card">
                <div className="course-card-body">
                  <span className="enrolled-tag">Enrolled</span>
                  <h2 className="course-title">{item.courseTitle}</h2>
                  <p className="course-instructor">
                    Instructor: {item.instructor}
                  </p>

                  <div className="enrollment-meta-list">
                    <div className="enrollment-meta-row">
                      <span>Duration</span>
                      <strong>{item.durationHours} hrs</strong>
                    </div>
                    <div className="enrollment-meta-row">
                      <span>Enrolled On</span>
                      <strong>{item.enrollmentDate}</strong>
                    </div>
                    <div className="enrollment-meta-row">
                      <span>Price</span>
                      <strong className="course-price">
                        {formatPrice(item.price)}
                      </strong>
                    </div>
                  </div>
                </div>

                <div className="course-card-footer">
                  <Link
                    to={`/courses/${item.courseId}`}
                    className="btn btn-secondary btn-block"
                  >
                    View Course
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
    </section>
  );
}

export default MyEnrollments;
