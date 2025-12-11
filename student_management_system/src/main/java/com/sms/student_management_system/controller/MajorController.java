package com.sms.student_management_system.controller;

import com.sms.student_management_system.entity.Major;
import com.sms.student_management_system.service.MajorService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/majors")
public class MajorController {
    private final MajorService svc;
    public MajorController(MajorService svc){ this.svc = svc; }

    @GetMapping
    public List<Major> list(){ return svc.listAll(); }

    @GetMapping("/{id}")
    public ResponseEntity<Major> get(@PathVariable Integer id) {
        return svc.getById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Major create(@RequestBody Major m){ return svc.save(m); }
    @PutMapping("/{id}")
    public ResponseEntity<Major> update(@PathVariable Integer id, @RequestBody Major m) {
        return svc.getById(id).map(existing -> {
            Major updated = new Major();
            updated.setId(id);
            updated.setMajorCode(m.getMajorCode());
            updated.setMajorName(m.getMajorName());
            updated.setDeptId(m.getDeptId());
            updated.setMajorDescription(m.getMajorDescription());
            return ResponseEntity.ok(svc.save(updated));
        }).orElse(ResponseEntity.notFound().build());
    }
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Integer id){ svc.delete(id); }
}

