package com.sms.student_management_system.service;

import com.sms.student_management_system.entity.ClassInfo;
import com.sms.student_management_system.repository.ClassRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class ClassService {
    private final ClassRepository repo;
    public ClassService(ClassRepository repo) { this.repo = repo; }
    public List<ClassInfo> listAll() { return repo.findAll(); }
    public ClassInfo save(ClassInfo c) { return repo.save(c); }
    public void delete(Integer id) { repo.deleteById(id); }
}

