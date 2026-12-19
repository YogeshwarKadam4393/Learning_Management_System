import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import CourseList from './pages/CourseList.jsx';
import CourseDetails from './pages/CourseDetails.jsx';
import AddCourse from './pages/AddCourse.jsx';
import Students from './pages/Students.jsx';
import MyEnrollments from './pages/MyEnrollments.jsx';

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Navigate to="/courses" replace />} />
          <Route path="/courses" element={<CourseList />} />
          <Route path="/courses/:id" element={<CourseDetails />} />
          <Route path="/add-course" element={<AddCourse />} />
          <Route path="/students" element={<Students />} />
          <Route path="/my-enrollments" element={<MyEnrollments />} />
          <Route path="*" element={<Navigate to="/courses" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
