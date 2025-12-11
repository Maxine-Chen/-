package com.sms.student_management_system.controller;

import com.sms.student_management_system.entity.ViewStudentInfo;
import com.sms.student_management_system.service.ViewService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/view")
public class ViewController {

    private final ViewService svc;

    public ViewController(ViewService svc){
        this.svc = svc;
    }

    @GetMapping("/students")
    public List<ViewStudentInfo> list() {
        return svc.listAll();
    }

    // ********* 新增：按学号查询 *********
    @GetMapping("/student")
    public ViewStudentInfo getBySno(String sno) {
        return svc.findBySno(sno);
    }
}
