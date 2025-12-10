package com.sms.student_management_system.entity;

import lombok.Data;

import java.math.BigDecimal;

@Data
public class TranscriptResult {
    private String term; // DI-SP02
    private String courseName; // DI-SP03
    private Integer credits; // DI-SP04
    private BigDecimal score; // DI-SP05
    private BigDecimal gradePoint; // DI-SP06
}
