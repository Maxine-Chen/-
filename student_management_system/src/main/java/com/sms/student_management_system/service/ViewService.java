package com.sms.student_management_system.service;

import com.sms.student_management_system.entity.ViewStudentInfo;
import com.sms.student_management_system.repository.ViewStudentInfoRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class ViewService {
    private final ViewStudentInfoRepository repo;
    public ViewService(ViewStudentInfoRepository repo) { this.repo = repo; }
    public List<ViewStudentInfo> listAll() { return repo.findAll(); }
}

