package com.sms.student_management_system.service;

import com.sms.student_management_system.entity.RewardPunishment;
import com.sms.student_management_system.repository.RewardPunishmentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class RewardPunishmentService {
    private final RewardPunishmentRepository repo;
    public RewardPunishmentService(RewardPunishmentRepository repo) { this.repo = repo; }
    public List<RewardPunishment> listAll() { return repo.findAll(); }
    public RewardPunishment save(RewardPunishment r) { return repo.save(r); }
    public void delete(Integer id) { repo.deleteById(id); }
}

