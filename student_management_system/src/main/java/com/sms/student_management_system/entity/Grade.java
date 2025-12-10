package com.sms.student_management_system.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.math.BigDecimal;

@Entity
@Table(name = "grades031",
        uniqueConstraints = {@UniqueConstraint(columnNames = {"student_id","course_id","term"})})
@Data
public class Grade {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id; // DI-001

    @Column(name = "student_id")
    private Integer studentId; // DI-012

    @Column(name = "course_id")
    private Integer courseId; // DI-054

    @Column(name = "term")
    private String term; // DI-055

    @Column(name = "score", precision = 5, scale = 2)
    private BigDecimal score; // DI-056

    @Column(name = "grade_type")
    private String gradeType; // DI-057

    @Column(name = "grade_point", precision = 5, scale = 2)
    private BigDecimal gradePoint; // DI-058
}
