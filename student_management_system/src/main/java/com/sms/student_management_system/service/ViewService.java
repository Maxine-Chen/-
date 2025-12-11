package com.sms.student_management_system.service;

import com.sms.student_management_system.entity.ViewStudentInfo;
import com.sms.student_management_system.repository.ViewStudentInfoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)


public class ViewService {

    @Autowired
    private ViewStudentInfoRepository repo;

    public List<ViewStudentInfo> listAll() {
        return repo.findAll();
    }

    public ViewStudentInfo findBySno(String sno) {
        return repo.findByStudentNo(sno);
    }
}
