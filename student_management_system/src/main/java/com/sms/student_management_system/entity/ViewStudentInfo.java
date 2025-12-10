package com.sms.student_management_system.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "v_student_info031")
@Data
public class ViewStudentInfo {

    @Id
    @Column(name = "student_no")
    private String studentNo; // DI-V01

    @Column(name = "student_name")
    private String studentName; // DI-V02

    @Column(name = "class_name")
    private String className; // DI-V03

    @Column(name = "major_name")
    private String majorName; // DI-V04

    @Column(name = "dept_name")
    private String deptName; // DI-V05
}
