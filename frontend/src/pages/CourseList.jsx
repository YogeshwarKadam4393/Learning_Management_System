import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import CourseCard from '../components/CourseCard.jsx';
import Loading from '../components/Loading.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import { getCourses } from '../services/api.js';

const PAGE_SIZE = 5;

function CourseList() {
  const [courses, setCourses] = useState([]);
  const [searchInput, setSearchInput] = useState('');
  const [activeSearch, setActiveSearch] = useState('');
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    const fetchCourses = async () => {
      setLoading(true);
      setError('');

      try {
        const data = await getCourses(activeSearch, page, PAGE_SIZE);
        if (!isMounted) {
          return;
        }
        setCourses(Array.isArray(data.content) ? data.content : []);
        setTotalPages(data.totalPages || 0);
        setTotalElements(data.totalElements || 0);
      } catch (err) {
        if (!isMounted) {
          return;
        }
        const message =
          err.response?.data?.message ||
          'Unable to load courses. Please make sure the backend server is running.';
        setError(message);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchCourses();

    return () => {
      isMounted = false;
    };
  }, [activeSearch, page]);

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    setPage(0);
    setActiveSearch(searchInput.trim());
  };

  const handleClearSearch = () => {
    setSearchInput('');
    setActiveSearch('');
    setPage(0);
  };

  const handlePreviousPage = () => {
    if (page > 0) {
      setPage(page - 1);
    }
  };

  const handleNextPage = () => {
    if (page + 1 < totalPages) {
      setPage(page + 1);
    }
  };

  return (
    <section className="page-section">
      <div className="page-header">
        <div>
          <h1 className="page-title">Available Courses</h1>
          <p className="page-subtitle">
            Browse courses and enroll to start learning.
          </p>
        </div>
        <div className="header-actions">
          {!loading && !error && (
            <span className="count-badge">{totalElements} Course(s)</span>
          )}
          <Link to="/add-course" className="btn btn-primary">
            + Add Course
          </Link>
        </div>
      </div>

      <form className="search-bar" onSubmit={handleSearchSubmit}>
        <input
          type="text"
          className="search-input"
          placeholder="Search courses by title (e.g., Java, React)..."
          value={searchInput}
          onChange={(event) => setSearchInput(event.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          Search
        </button>
        {(activeSearch || searchInput) && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleClearSearch}
          >
            Clear
          </button>
        )}
      </form>

      {loading && <Loading message="Loading available courses..." />}

      {!loading && error && <ErrorMessage message={error} />}

      {!loading && !error && courses.length === 0 && (
        <div className="state-box empty-box">
          <h2>No courses found</h2>
          <p>
            {activeSearch
              ? `No courses matched "${activeSearch}". Try another keyword.`
              : 'No courses are available right now.'}
          </p>
          {activeSearch ? (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleClearSearch}
            >
              Show All Courses
            </button>
          ) : (
            <Link to="/add-course" className="btn btn-primary">
              + Add Your First Course
            </Link>
          )}
        </div>
      )}

      {!loading && !error && courses.length > 0 && (
        <>
          <div className="card-grid">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handlePreviousPage}
                disabled={page === 0}
              >
                Previous
              </button>
              <span className="pagination-info">
                Page {page + 1} of {totalPages}
              </span>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleNextPage}
                disabled={page + 1 >= totalPages}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default CourseList;
