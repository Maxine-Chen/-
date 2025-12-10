package com.sms.student_management_system.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDate;

@Entity
@Table(name = "students031")
@Data
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id; // DI-001

    @Column(name = "student_no", unique = true, nullable = false)
    private String studentNo; // DI-002

    @Column(name = "student_name", nullable = false)
    private String studentName; // DI-003

    @Column(name = "gender", length = 1)
    private String gender; // DI-004

    @Column(name = "status")
    private String status; // DI-005

    @Column(name = "ethnicity")
    private String ethnicity; // DI-006

    @Column(name = "dob")
    private LocalDate dob; // DI-007

    @Column(name = "id_card")
    private String idCard; // DI-008

    @Column(name = "phone")
    private String phone; // DI-009

    @Column(name = "email")
    private String email; // DI-010

    @Column(name = "address")
    private String address; // DI-011

    @Column(name = "class_id")
    private Integer classId; // DI-012

    @Column(name = "enrollment_year")
    private Integer enrollmentYear; // DI-013
}
