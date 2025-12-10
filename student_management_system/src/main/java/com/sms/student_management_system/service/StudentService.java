package com.sms.student_management_system.service;

import com.sms.student_management_system.entity.Student;
import com.sms.student_management_system.repository.StudentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class StudentService {

    private final StudentRepository repo;

    public StudentService(StudentRepository repo) {
        this.repo = repo;
    }

    public List<Student> listAll() {
        return repo.findAll();
    }

    public Optional<Student> getById(Integer id) {
        return repo.findById(id);
    }

    public Optional<Student> getByStudentNo(String studentNo) {
        return repo.findByStudentNo(studentNo);
    }

    public Student save(Student s) {
        return repo.save(s);
    }

    public void delete(Integer id) {
        repo.deleteById(id);
    }
}