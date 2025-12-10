package com.sms.student_management_system.repository;

import com.sms.student_management_system.entity.Major;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MajorRepository extends JpaRepository<Major, Integer> {
}