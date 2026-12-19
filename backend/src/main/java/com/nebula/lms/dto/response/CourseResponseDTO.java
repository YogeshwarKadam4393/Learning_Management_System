package com.nebula.lms.dto.response;

import java.math.BigDecimal;

public class CourseResponseDTO {

    private Long id;
    private String title;
    private String description;
    private String instructor;
    private Integer durationHours;
    private BigDecimal price;

    public CourseResponseDTO() {
    }

    public CourseResponseDTO(Long id, String title, String description,
                             String instructor, Integer durationHours, BigDecimal price) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.instructor = instructor;
        this.durationHours = durationHours;
        this.price = price;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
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
}
