package com.sms.student_management_system.controller;

import com.sms.student_management_system.entity.Major;
import com.sms.student_management_system.service.MajorService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/majors")
public class MajorController {
    private final MajorService svc;
    public MajorController(MajorService svc){ this.svc = svc; }

    @GetMapping
    public List<Major> list(){ return svc.listAll(); }
    @PostMapping
    public Major create(@RequestBody Major m){ return svc.save(m); }
    @PutMapping("/{id}")
    public Major update(@PathVariable Integer id, @RequestBody Major m){ m.setId(id); return svc.save(m); }
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Integer id){ svc.delete(id); }
}

