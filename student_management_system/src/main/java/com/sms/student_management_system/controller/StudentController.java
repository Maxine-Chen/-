package com.sms.student_management_system.controller;

import com.sms.student_management_system.entity.Student;
import com.sms.student_management_system.service.StudentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    private final StudentService svc;
    public StudentController(StudentService svc) { this.svc = svc; }

    @GetMapping
    public List<Student> list() { return svc.listAll(); }

    @GetMapping("/{id}")
    public ResponseEntity<Student> get(@PathVariable Integer id) {
        return svc.getById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/byNo/{studentNo}")
    public ResponseEntity<Student> getByNo(@PathVariable String studentNo) {
        return svc.getByStudentNo(studentNo).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Student create(@RequestBody Student s) { return svc.save(s); }

    @PutMapping("/{id}")
    public ResponseEntity<Student> update(@PathVariable Integer id, @RequestBody Student s) {
        return svc.getById(id).map(existing -> {
            Student updated = new Student();
            updated.setId(id);
            updated.setStudentNo(s.getStudentNo());
            updated.setStudentName(s.getStudentName());
            updated.setGender(s.getGender());
            updated.setStatus(s.getStatus());
            updated.setEthnicity(s.getEthnicity());
            updated.setDob(s.getDob());
            updated.setIdCard(s.getIdCard());
            updated.setPhone(s.getPhone());
            updated.setEmail(s.getEmail());
            updated.setAddress(s.getAddress());
            updated.setClassId(s.getClassId());
            updated.setEnrollmentYear(s.getEnrollmentYear());
            return ResponseEntity.ok(svc.save(updated));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        svc.delete(id);
        return ResponseEntity.noContent().build();
    }
}
