package com.nebula.lms.dto.response;

import java.math.BigDecimal;
import java.time.LocalDate;

public class EnrollmentResponseDTO {

    private Long enrollmentId;
    private Long studentId;
    private Long courseId;
    private String courseTitle;
    private String instructor;
    private Integer durationHours;
    private BigDecimal price;
    private LocalDate enrollmentDate;

    public EnrollmentResponseDTO() {
    }

    public EnrollmentResponseDTO(Long enrollmentId, Long studentId, Long courseId,
                                 String courseTitle, String instructor,
                                 Integer durationHours, BigDecimal price,
                                 LocalDate enrollmentDate) {
        this.enrollmentId = enrollmentId;
        this.studentId = studentId;
        this.courseId = courseId;
        this.courseTitle = courseTitle;
        this.instructor = instructor;
        this.durationHours = durationHours;
        this.price = price;
        this.enrollmentDate = enrollmentDate;
    }

    public Long getEnrollmentId() {
        return enrollmentId;
    }

    public void setEnrollmentId(Long enrollmentId) {
        this.enrollmentId = enrollmentId;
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

    public String getCourseTitle() {
        return courseTitle;
    }

    public void setCourseTitle(String courseTitle) {
        this.courseTitle = courseTitle;
    }

    public String getInstructor() {
        return instructor;
    }

    public void setInstructor(String instructor) {
        this.instructor = instructor;
    }

    public Integer getDurationHours() {
        return durationHours;
    }

    public void setDurationHours(Integer durationHours) {
        this.durationHours = durationHours;
    }

    public BigDecimal getPrice() {
        return price;
    }

    public void setPrice(BigDecimal price) {
        this.price = price;
    }

    public LocalDate getEnrollmentDate() {
        return enrollmentDate;
    }

    public void setEnrollmentDate(LocalDate enrollmentDate) {
        this.enrollmentDate = enrollmentDate;
    }
}
