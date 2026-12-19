package com.nebula.lms.service.impl;

import com.nebula.lms.dto.request.EnrollmentRequestDTO;
import com.nebula.lms.dto.response.EnrollmentResponseDTO;
import com.nebula.lms.entity.Course;
import com.nebula.lms.entity.Enrollment;
import com.nebula.lms.exception.DuplicateEnrollmentException;
import com.nebula.lms.exception.ResourceNotFoundException;
import com.nebula.lms.repository.CourseRepository;
import com.nebula.lms.repository.EnrollmentRepository;
import com.nebula.lms.repository.StudentRepository;
import com.nebula.lms.service.EnrollmentService;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class EnrollmentServiceImpl implements EnrollmentService {

    private final EnrollmentRepository enrollmentRepository;
    private final CourseRepository courseRepository;
    private final StudentRepository studentRepository;

    public EnrollmentServiceImpl(EnrollmentRepository enrollmentRepository,
                                 CourseRepository courseRepository,
                                 StudentRepository studentRepository) {
        this.enrollmentRepository = enrollmentRepository;
        this.courseRepository = courseRepository;
        this.studentRepository = studentRepository;
    }

    @Override
    @Transactional
    public EnrollmentResponseDTO enrollStudent(EnrollmentRequestDTO requestDTO) {
        Long studentId = requestDTO.getStudentId();
        Long courseId = requestDTO.getCourseId();

        if (studentId == null || studentId <= 0) {
            throw new IllegalArgumentException("Student ID must be greater than 0");
        }
        if (courseId == null || courseId <= 0) {
            throw new IllegalArgumentException("Course ID must be greater than 0");
        }

        if (!studentRepository.existsById(studentId)) {
            throw new ResourceNotFoundException("Student not found with ID: " + studentId);
        }

        Optional<Course> optionalCourse = courseRepository.findById(courseId);
        if (!optionalCourse.isPresent()) {
            throw new ResourceNotFoundException("Course not found with ID: " + courseId);
        }
        Course course = optionalCourse.get();

        boolean alreadyEnrolled = enrollmentRepository.existsByStudentIdAndCourse_Id(studentId, courseId);
        if (alreadyEnrolled) {
            throw new DuplicateEnrollmentException("Already enrolled");
        }

        Enrollment enrollment = new Enrollment(studentId, course);
        Enrollment savedEnrollment;
        try {
            savedEnrollment = enrollmentRepository.saveAndFlush(enrollment);
        } catch (DataIntegrityViolationException ex) {
            throw new DuplicateEnrollmentException("Already enrolled");
        }

        return convertToResponseDTO(savedEnrollment);
    }

    @Override
    @Transactional(readOnly = true)
    public List<EnrollmentResponseDTO> getStudentEnrollments(Long studentId) {
        if (studentId == null || studentId <= 0) {
            throw new IllegalArgumentException("Student ID must be greater than 0");
        }
        if (!studentRepository.existsById(studentId)) {
            throw new ResourceNotFoundException("Student not found with ID: " + studentId);
        }

        List<Enrollment> enrollments = enrollmentRepository.findByStudentId(studentId);
        List<EnrollmentResponseDTO> responseList = new ArrayList<EnrollmentResponseDTO>();

        for (Enrollment enrollment : enrollments) {
            responseList.add(convertToResponseDTO(enrollment));
        }

        return responseList;
    }

    private EnrollmentResponseDTO convertToResponseDTO(Enrollment enrollment) {
        Course course = enrollment.getCourse();
        return new EnrollmentResponseDTO(
                enrollment.getId(),
                enrollment.getStudentId(),
                course.getId(),
                course.getTitle(),
                course.getInstructor(),
                course.getDurationHours(),
                course.getPrice(),
                enrollment.getEnrollmentDate()
        );
    }
}
