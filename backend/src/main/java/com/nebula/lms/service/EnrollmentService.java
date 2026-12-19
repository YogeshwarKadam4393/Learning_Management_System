package com.nebula.lms.service;

import com.nebula.lms.dto.request.EnrollmentRequestDTO;
import com.nebula.lms.dto.response.EnrollmentResponseDTO;

import java.util.List;

public interface EnrollmentService {

    EnrollmentResponseDTO enrollStudent(EnrollmentRequestDTO requestDTO);

    List<EnrollmentResponseDTO> getStudentEnrollments(Long studentId);
}
