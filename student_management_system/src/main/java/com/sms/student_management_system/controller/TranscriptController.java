package com.sms.student_management_system.controller;

import com.sms.student_management_system.entity.TranscriptResult;
import com.sms.student_management_system.service.TranscriptService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/transcript")
public class TranscriptController {
    private final TranscriptService svc;
    public TranscriptController(TranscriptService svc) { this.svc = svc; }

    @GetMapping("/{studentNo}")
    public List<TranscriptResult> getTranscript(@PathVariable String studentNo) {
        return svc.callTranscript(studentNo);
    }
}

