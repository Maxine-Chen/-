package com.sms.student_management_system.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "courses031")
@Data
public class Course {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id; // DI-001

    @Column(name = "course_code", unique = true, nullable = false)
    private String courseCode; // DI-047

    @Column(name = "course_name", nullable = false)
    private String courseName; // DI-048

    @Column(name = "credits")
    private Integer credits; // DI-049

    @Column(name = "hours")
    private Integer hours; // DI-050

    @Column(name = "course_nature")
    private String courseNature; // DI-051

    @Column(name = "dept_id")
    private Integer deptId; // DI-052

    @Column(name = "course_description")
    private String courseDescription; // DI-053
}
