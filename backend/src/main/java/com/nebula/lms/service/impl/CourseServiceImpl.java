package com.nebula.lms.service.impl;

import com.nebula.lms.dto.request.CourseRequestDTO;
import com.nebula.lms.dto.response.CourseResponseDTO;
import com.nebula.lms.entity.Course;
import com.nebula.lms.exception.ResourceNotFoundException;
import com.nebula.lms.repository.CourseRepository;
import com.nebula.lms.service.CourseService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class CourseServiceImpl implements CourseService {

    private final CourseRepository courseRepository;

    public CourseServiceImpl(CourseRepository courseRepository) {
        this.courseRepository = courseRepository;
    }

    @Override
    @Transactional
    public CourseResponseDTO createCourse(CourseRequestDTO requestDTO) {
        Course course = new Course();
        course.setTitle(requestDTO.getTitle().trim());
        course.setDescription(requestDTO.getDescription().trim());
        course.setInstructor(requestDTO.getInstructor().trim());
        course.setDurationHours(requestDTO.getDurationHours());
        course.setPrice(requestDTO.getPrice());

        Course savedCourse = courseRepository.save(course);
        return convertToResponseDTO(savedCourse);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<CourseResponseDTO> getAllCourses(String search, int page, int size) {
        if (page < 0) {
            throw new IllegalArgumentException("Page index must not be negative");
        }
        if (size <= 0 || size > 100) {
            throw new IllegalArgumentException("Page size must be between 1 and 100");
        }

        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.ASC, "id"));
        Page<Course> coursePage;

        if (search != null && !search.trim().isEmpty()) {
            coursePage = courseRepository.findByTitleContainingIgnoreCase(search.trim(), pageable);
        } else {
            coursePage = courseRepository.findAll(pageable);
        }

        List<CourseResponseDTO> responseList = new ArrayList<CourseResponseDTO>();
        for (Course course : coursePage.getContent()) {
            responseList.add(convertToResponseDTO(course));
        }

        return new PageImpl<CourseResponseDTO>(responseList, pageable, coursePage.getTotalElements());
    }

    @Override
    @Transactional(readOnly = true)
    public CourseResponseDTO getCourseById(Long id) {
        if (id == null || id <= 0) {
            throw new IllegalArgumentException("Course ID must be greater than 0");
        }

        Optional<Course> optionalCourse = courseRepository.findById(id);
        if (!optionalCourse.isPresent()) {
            throw new ResourceNotFoundException("Course not found with ID: " + id);
        }

        return convertToResponseDTO(optionalCourse.get());
    }

    private CourseResponseDTO convertToResponseDTO(Course course) {
        return new CourseResponseDTO(
                course.getId(),
                course.getTitle(),
                course.getDescription(),
                course.getInstructor(),
                course.getDurationHours(),
                course.getPrice()
        );
    }
}
