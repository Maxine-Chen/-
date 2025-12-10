package com.sms.student_management_system.controller;

import com.sms.student_management_system.entity.Course;
import com.sms.student_management_system.service.CourseService;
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
    public Course update(@PathVariable Integer id, @RequestBody Course c){ c.setId(id); return svc.save(c); }
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Integer id){ svc.delete(id); }
}

