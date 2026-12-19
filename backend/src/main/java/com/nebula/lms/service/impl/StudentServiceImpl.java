package com.nebula.lms.service.impl;

import com.nebula.lms.dto.request.StudentRequestDTO;
import com.nebula.lms.dto.response.StudentResponseDTO;
import com.nebula.lms.entity.Student;
import com.nebula.lms.exception.DuplicateResourceException;
import com.nebula.lms.exception.ResourceNotFoundException;
import com.nebula.lms.repository.EnrollmentRepository;
import com.nebula.lms.repository.StudentRepository;
import com.nebula.lms.service.StudentService;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class StudentServiceImpl implements StudentService {

    private final StudentRepository studentRepository;
    private final EnrollmentRepository enrollmentRepository;

    public StudentServiceImpl(StudentRepository studentRepository,
                              EnrollmentRepository enrollmentRepository) {
        this.studentRepository = studentRepository;
        this.enrollmentRepository = enrollmentRepository;
    }

    @Override
    @Transactional
    public StudentResponseDTO createStudent(StudentRequestDTO requestDTO) {
        String email = requestDTO.getEmail().trim().toLowerCase();
        if (studentRepository.existsByEmailIgnoreCase(email)) {
            throw new DuplicateResourceException("Student already exists with email: " + email);
        }

        Student student = new Student(
                requestDTO.getName().trim(),
                email,
                requestDTO.getPhone().trim()
        );

        Student savedStudent;
        try {
            savedStudent = studentRepository.saveAndFlush(student);
        } catch (DataIntegrityViolationException ex) {
            throw new DuplicateResourceException("Student already exists with email: " + email);
        }

        return convertToResponseDTO(savedStudent);
    }

    @Override
    @Transactional(readOnly = true)
    public List<StudentResponseDTO> getAllStudents() {
        List<Student> students = studentRepository.findAll(Sort.by(Sort.Direction.ASC, "id"));
        List<StudentResponseDTO> responseList = new ArrayList<StudentResponseDTO>();

        for (Student student : students) {
            responseList.add(convertToResponseDTO(student));
        }

        return responseList;
    }

    @Override
    @Transactional(readOnly = true)
    public StudentResponseDTO getStudentById(Long id) {
        Student student = findStudentOrThrow(id);
        return convertToResponseDTO(student);
    }

    @Override
    @Transactional
    public StudentResponseDTO updateStudent(Long id, StudentRequestDTO requestDTO) {
        Student student = findStudentOrThrow(id);
        String email = requestDTO.getEmail().trim().toLowerCase();

        if (studentRepository.existsByEmailIgnoreCaseAndIdNot(email, id)) {
            throw new DuplicateResourceException("Another student already exists with email: " + email);
        }

        student.setName(requestDTO.getName().trim());
        student.setEmail(email);
        student.setPhone(requestDTO.getPhone().trim());

        Student updatedStudent;
        try {
            updatedStudent = studentRepository.saveAndFlush(student);
        } catch (DataIntegrityViolationException ex) {
            throw new DuplicateResourceException("Another student already exists with email: " + email);
        }

        return convertToResponseDTO(updatedStudent);
    }

    @Override
    @Transactional
    public void deleteStudent(Long id) {
        Student student = findStudentOrThrow(id);

        if (enrollmentRepository.existsByStudentId(id)) {
            throw new IllegalArgumentException(
                    "Cannot delete student with ID " + id + " because active course enrollments exist."
            );
        }

        studentRepository.delete(student);
    }

    private Student findStudentOrThrow(Long id) {
        if (id == null || id <= 0) {
            throw new IllegalArgumentException("Student ID must be greater than 0");
        }

        Optional<Student> optionalStudent = studentRepository.findById(id);
        if (!optionalStudent.isPresent()) {
            throw new ResourceNotFoundException("Student not found with ID: " + id);
        }

        return optionalStudent.get();
    }

    private StudentResponseDTO convertToResponseDTO(Student student) {
        return new StudentResponseDTO(
                student.getId(),
                student.getName(),
                student.getEmail(),
                student.getPhone()
        );
    }
}
