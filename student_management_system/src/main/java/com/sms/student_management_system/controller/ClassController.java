package com.sms.student_management_system.controller;

import com.sms.student_management_system.entity.ClassInfo;
import com.sms.student_management_system.service.ClassService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/classes")
public class ClassController {
    private final ClassService svc;
    public ClassController(ClassService svc) { this.svc = svc; }

    @GetMapping
    public List<ClassInfo> list(){ return svc.listAll(); }

    @GetMapping("/{id}")
    public ResponseEntity<ClassInfo> get(@PathVariable Integer id) {
        return svc.getById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ClassInfo create(@RequestBody ClassInfo c){ return svc.save(c); }
    @PutMapping("/{id}")
    public ResponseEntity<ClassInfo> update(@PathVariable Integer id, @RequestBody ClassInfo c) {
        return svc.getById(id).map(existing -> {
            ClassInfo updated = new ClassInfo();
            updated.setId(id);
            updated.setClassCode(c.getClassCode());
            updated.setClassName(c.getClassName());
            updated.setMajorId(c.getMajorId());
            updated.setGradeYear(c.getGradeYear());
            updated.setCounselor(c.getCounselor());
            updated.setStudentCount(c.getStudentCount());
            updated.setClassDescription(c.getClassDescription());
            return ResponseEntity.ok(svc.save(updated));
        }).orElse(ResponseEntity.notFound().build());
    }
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Integer id){ svc.delete(id); }
}

