package com.sms.student_management_system.controller;

import com.sms.student_management_system.entity.RewardPunishment;
import com.sms.student_management_system.service.RewardPunishmentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/rp")
public class RewardPunishmentController {
    private final RewardPunishmentService svc;
    public RewardPunishmentController(RewardPunishmentService svc){ this.svc = svc; }

    @GetMapping
    public List<RewardPunishment> list(){ return svc.listAll(); }

    @GetMapping("/{id}")
    public ResponseEntity<RewardPunishment> get(@PathVariable Integer id) {
        return svc.getById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public RewardPunishment create(@RequestBody RewardPunishment r){ return svc.save(r); }
    @PutMapping("/{id}")
    public ResponseEntity<RewardPunishment> update(@PathVariable Integer id, @RequestBody RewardPunishment r) {
        return svc.getById(id).map(existing -> {
            RewardPunishment updated = new RewardPunishment();
            updated.setId(id);
            updated.setStudentId(r.getStudentId());
            updated.setRpType(r.getRpType());
            updated.setTitle(r.getTitle());
            updated.setReason(r.getReason());
            updated.setLevel(r.getLevel());
            updated.setIssuer(r.getIssuer());
            updated.setDate(r.getDate());
            updated.setPoints(r.getPoints());
            updated.setCreatedBy(r.getCreatedBy());
            return ResponseEntity.ok(svc.save(updated));
        }).orElse(ResponseEntity.notFound().build());
    }
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Integer id){ svc.delete(id); }
}

