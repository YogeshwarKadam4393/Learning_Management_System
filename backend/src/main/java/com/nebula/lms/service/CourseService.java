package com.nebula.lms.service;

import com.nebula.lms.dto.request.CourseRequestDTO;
import com.nebula.lms.dto.response.CourseResponseDTO;
import org.springframework.data.domain.Page;

public interface CourseService {

    CourseResponseDTO createCourse(CourseRequestDTO requestDTO);

    Page<CourseResponseDTO> getAllCourses(String search, int page, int size);

    CourseResponseDTO getCourseById(Long id);
}
