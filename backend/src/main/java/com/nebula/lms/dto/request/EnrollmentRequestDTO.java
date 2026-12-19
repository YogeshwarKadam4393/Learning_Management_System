package com.nebula.lms.dto.request;

import javax.validation.constraints.NotNull;
import javax.validation.constraints.Positive;

public class EnrollmentRequestDTO {

    @NotNull(message = "Student ID is required")
    @Positive(message = "Student ID must be greater than 0")
    private Long studentId;

    @NotNull(message = "Course ID is required")
    @Positive(message = "Course ID must be greater than 0")
    private Long courseId;

    public EnrollmentRequestDTO() {
    }

    public EnrollmentRequestDTO(Long studentId, Long courseId) {
        this.studentId = studentId;
        this.courseId = courseId;
    }

    public Long getStudentId() {
        return studentId;
    }

    public void setStudentId(Long studentId) {
        this.studentId = studentId;
    }

    public Long getCourseId() {
        return courseId;
    }

    public void setCourseId(Long courseId) {
        this.courseId = courseId;
    }
}
