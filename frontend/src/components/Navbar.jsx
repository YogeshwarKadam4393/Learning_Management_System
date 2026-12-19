import React from 'react';
import { Link, NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/courses" className="navbar-logo">
          <span className="logo-badge">N</span>
          <span>Nebula LMS</span>
        </Link>

        <nav className="navbar-links">
          <NavLink
            to="/courses"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Courses
          </NavLink>
          <NavLink
            to="/add-course"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Add Course
          </NavLink>
          <NavLink
            to="/students"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Students
          </NavLink>
          <NavLink
            to="/my-enrollments"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            My Enrollments
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
