package com.sms.student_management_system.repository;

import com.sms.student_management_system.entity.ClassInfo;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ClassRepository extends JpaRepository<ClassInfo, Integer> {
}