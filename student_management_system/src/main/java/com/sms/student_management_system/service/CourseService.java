package com.sms.student_management_system.service;

import com.sms.student_management_system.entity.Course;
import com.sms.student_management_system.repository.CourseRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class CourseService {
    private final CourseRepository repo;
    public CourseService(CourseRepository repo) { this.repo = repo; }
    public List<Course> listAll() { return repo.findAll(); }
    public Course save(Course c) { return repo.save(c); }
    public void delete(Integer id) { repo.deleteById(id); }
}

