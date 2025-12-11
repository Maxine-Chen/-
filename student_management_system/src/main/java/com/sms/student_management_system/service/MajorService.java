package com.sms.student_management_system.service;

import com.sms.student_management_system.entity.Major;
import com.sms.student_management_system.repository.MajorRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class MajorService {
    private final MajorRepository repo;
    public MajorService(MajorRepository repo) { this.repo = repo; }
    public List<Major> listAll() { return repo.findAll(); }
    public Optional<Major> getById(Integer id) { return repo.findById(id); }
    public Major save(Major m) { return repo.save(m); }
    public void delete(Integer id) { repo.deleteById(id); }
}

