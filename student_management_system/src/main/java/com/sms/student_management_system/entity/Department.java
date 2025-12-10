package com.sms.student_management_system.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "departments031")
@Data
public class Department {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "dept_code", unique = true, nullable = false)
    private String deptCode; // DI-037

    @Column(name = "dept_name", nullable = false)
    private String deptName; // DI-038

    @Column(name = "dept_description")
    private String deptDescription; // DI-039
}

