package com.sms.student_management_system.controller;

import com.sms.student_management_system.entity.Grade;
import com.sms.student_management_system.service.GradeService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/grades")
public class GradeController {
    private final GradeService svc;
    public GradeController(GradeService svc){ this.svc = svc; }

    @GetMapping
    public List<Grade> list(){ return svc.listAll(); }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody Grade g){
        // Unique check could be added here
        return ResponseEntity.ok(svc.save(g));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Grade> update(@PathVariable Integer id, @RequestBody Grade g){
        g.setId(id);
        return ResponseEntity.ok(svc.save(g));
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Integer id){ svc.delete(id); }
}

