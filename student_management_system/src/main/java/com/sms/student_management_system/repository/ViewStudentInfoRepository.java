package com.sms.student_management_system.repository;

import com.sms.student_management_system.entity.ViewStudentInfo;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ViewStudentInfoRepository extends JpaRepository<ViewStudentInfo, String> {
    ViewStudentInfo findByStudentNo(String studentNo);
}
