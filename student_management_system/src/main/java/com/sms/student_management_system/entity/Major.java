package com.sms.student_management_system.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "majors031")
@Data
public class Major {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "major_code", unique = true, nullable = false)
    private String majorCode; // DI-027

    @Column(name = "major_name", nullable = false)
    private String majorName; // DI-028

    @Column(name = "dept_id")
    private Integer deptId; // DI-029

    @Column(name = "major_description")
    private String majorDescription; // DI-030
}
