package com.nebula.lms.repository;

import com.nebula.lms.entity.Enrollment;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface EnrollmentRepository extends JpaRepository<Enrollment, Long> {

    boolean existsByStudentIdAndCourse_Id(Long studentId, Long courseId);

    boolean existsByStudentId(Long studentId);

    @EntityGraph(attributePaths = "course")
    List<Enrollment> findByStudentId(Long studentId);
}
