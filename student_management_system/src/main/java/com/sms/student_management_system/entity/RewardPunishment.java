package com.sms.student_management_system.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "rewards_punishments031")
@Data
public class RewardPunishment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id; // DI-001

    @Column(name = "student_id")
    private Integer studentId; // DI-012

    @Column(name = "rp_type")
    private String rpType; // DI-067

    @Column(name = "title")
    private String title; // DI-068

    @Column(name = "reason")
    private String reason; // DI-069

    @Column(name = "level")
    private String level; // DI-070

    @Column(name = "issuer")
    private String issuer; // DI-071

    @Column(name = "date")
    private java.time.LocalDate date; // DI-072

    @Column(name = "points")
    private Integer points; // DI-073

    @Column(name = "created_by")
    private String createdBy; // DI-074
}
