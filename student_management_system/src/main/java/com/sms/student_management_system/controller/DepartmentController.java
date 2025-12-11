package com.sms.student_management_system.controller;

import com.sms.student_management_system.entity.Department;
import com.sms.student_management_system.service.DepartmentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/departments")
public class DepartmentController {
    private final DepartmentService svc;
    public DepartmentController(DepartmentService svc){ this.svc = svc; }

    @GetMapping
    public List<Department> list(){ return svc.listAll(); }

    @GetMapping("/{id}")
    public ResponseEntity<Department> get(@PathVariable Integer id) {
        return svc.getById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Department create(@RequestBody Department d){ return svc.save(d); }
    @PutMapping("/{id}")
    public ResponseEntity<Department> update(@PathVariable Integer id, @RequestBody Department d) {
        return svc.getById(id).map(existing -> {
            Department updated = new Department();
            updated.setId(id);
            updated.setDeptCode(d.getDeptCode());
            updated.setDeptName(d.getDeptName());
            updated.setDeptDescription(d.getDeptDescription());
            return ResponseEntity.ok(svc.save(updated));
        }).orElse(ResponseEntity.notFound().build());
    }
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Integer id){ svc.delete(id); }
}

