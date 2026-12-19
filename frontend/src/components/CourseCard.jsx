import React from 'react';
import { Link } from 'react-router-dom';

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

function CourseCard({ course }) {
  return (
    <article className="card course-card">
      <div className="course-card-body">
        <h2 className="course-title">{course.title}</h2>
        <p className="course-instructor">Instructor: {course.instructor}</p>

        <div className="course-meta">
          <span className="meta-pill">{course.durationHours} hrs</span>
          <span className="course-price">{formatPrice(course.price)}</span>
        </div>
      </div>

      <div className="course-card-footer">
        <Link to={`/courses/${course.id}`} className="btn btn-primary btn-block">
          View Details
        </Link>
      </div>
    </article>
  );
}

export default CourseCard;
