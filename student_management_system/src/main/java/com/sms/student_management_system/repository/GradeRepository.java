package com.sms.student_management_system.repository;

import com.sms.student_management_system.entity.Grade;
import org.springframework.data.jpa.repository.JpaRepository;

public interface GradeRepository extends JpaRepository<Grade, Integer> {
}