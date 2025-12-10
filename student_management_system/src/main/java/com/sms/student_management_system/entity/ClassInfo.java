package com.sms.student_management_system.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "classes031")
@Data
public class ClassInfo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id; // DI-001

    @Column(name = "class_code", unique = true, nullable = false)
    private String classCode; // DI-015

    @Column(name = "class_name", nullable = false)
    private String className; // DI-016

    @Column(name = "major_id")
    private Integer majorId; // DI-017

    @Column(name = "grade_year")
    private Integer gradeYear; // DI-018

    @Column(name = "counselor")
    private String counselor; // DI-019

    @Column(name = "student_count")
    private Integer studentCount; // DI-020

    @Column(name = "class_description")
    private String classDescription; // DI-021
}
