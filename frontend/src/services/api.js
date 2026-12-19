import axios from 'axios';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

// Demo student ID used across enrollment pages until auth is added
export const DEMO_STUDENT_ID = 101;

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 10000
});

// Create a new course
export const createCourse = async (courseData) => {
  const response = await apiClient.post('/courses', courseData);
  return response.data;
};

// Get paginated list of courses with optional title search
export const getCourses = async (search = '', page = 0, size = 5) => {
  const params = { page, size };
  if (search && search.trim() !== '') {
    params.search = search.trim();
  }
  const response = await apiClient.get('/courses', { params });
  return response.data;
};

// Get details for a single course by ID
export const getCourseById = async (id) => {
  const response = await apiClient.get(`/courses/${id}`);
  return response.data;
};

// Get all students
export const getStudents = async () => {
  const response = await apiClient.get('/students');
  return response.data;
};

// Get a single student by ID
export const getStudentById = async (id) => {
  const response = await apiClient.get(`/students/${id}`);
  return response.data;
};

// Create a new student
export const createStudent = async (studentData) => {
  const response = await apiClient.post('/students', studentData);
  return response.data;
};

// Update an existing student
export const updateStudent = async (id, studentData) => {
  const response = await apiClient.put(`/students/${id}`, studentData);
  return response.data;
};

// Delete a student by ID
export const deleteStudent = async (id) => {
  await apiClient.delete(`/students/${id}`);
};

// Enroll a student into a course
export const enrollStudent = async (studentId, courseId) => {
  const response = await apiClient.post('/enrollments', {
    studentId,
    courseId
  });
  return response.data;
};

// Get all enrollments for a specific student
export const getStudentEnrollments = async (studentId) => {
  const response = await apiClient.get(`/students/${studentId}/enrollments`);
  return response.data;
};

export default apiClient;
