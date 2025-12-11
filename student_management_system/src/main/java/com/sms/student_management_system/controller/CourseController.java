package com.sms.student_management_system.controller;

import com.sms.student_management_system.entity.Course;
import com.sms.student_management_system.service.CourseService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/courses")
public class CourseController {
    private final CourseService svc;
    public CourseController(CourseService svc){ this.svc = svc; }

    @GetMapping
    public List<Course> list(){ return svc.listAll(); }

    @PostMapping
    public Course create(@RequestBody Course c){ return svc.save(c); }

    @PutMapping("/{id}")
    public ResponseEntity<Course> update(@PathVariable Integer id, @RequestBody Course c) {
        Course updated = new Course();
        updated.setId(id);
        updated.setCourseCode(c.getCourseCode());
        updated.setCourseName(c.getCourseName());
        updated.setCredits(c.getCredits());
        updated.setHours(c.getHours());
        updated.setCourseNature(c.getCourseNature());
        updated.setDeptId(c.getDeptId());
        return ResponseEntity.ok(svc.save(updated));
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Integer id){ svc.delete(id); }
}

