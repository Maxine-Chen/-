package com.sms.student_management_system.service;

import com.sms.student_management_system.entity.Department;
import com.sms.student_management_system.repository.DepartmentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class DepartmentService {
    private final DepartmentRepository repo;
    public DepartmentService(DepartmentRepository repo) { this.repo = repo; }
    public List<Department> listAll() { return repo.findAll(); }
    public Optional<Department> getById(Integer id) { return repo.findById(id); }
    public Department save(Department d) { return repo.save(d); }
    public void delete(Integer id) { repo.deleteById(id); }
}

