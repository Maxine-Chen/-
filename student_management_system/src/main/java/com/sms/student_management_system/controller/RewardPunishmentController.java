package com.sms.student_management_system.controller;

import com.sms.student_management_system.entity.RewardPunishment;
import com.sms.student_management_system.service.RewardPunishmentService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/rp")
public class RewardPunishmentController {
    private final RewardPunishmentService svc;
    public RewardPunishmentController(RewardPunishmentService svc){ this.svc = svc; }

    @GetMapping
    public List<RewardPunishment> list(){ return svc.listAll(); }
    @PostMapping
    public RewardPunishment create(@RequestBody RewardPunishment r){ return svc.save(r); }
    @PutMapping("/{id}")
    public RewardPunishment update(@PathVariable Integer id, @RequestBody RewardPunishment r){ r.setId(id); return svc.save(r); }
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Integer id){ svc.delete(id); }
}

