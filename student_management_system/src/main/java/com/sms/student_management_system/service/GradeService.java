package com.sms.student_management_system.service;

import com.sms.student_management_system.entity.Grade;
import com.sms.student_management_system.repository.GradeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class GradeService {
    private final GradeRepository repo;
    public GradeService(GradeRepository repo) { this.repo = repo; }
    public List<Grade> listAll() { return repo.findAll(); }
    public Grade save(Grade g) { return repo.save(g); }
    public void delete(Integer id) { repo.deleteById(id); }
}

