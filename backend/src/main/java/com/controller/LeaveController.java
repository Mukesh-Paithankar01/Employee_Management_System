package com.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.dto.LeaveRequestDTO;
import com.dto.LeaveStatusUpdateDTO;
import com.entity.Leave;
import com.service.LeaveService;

@RestController
@RequestMapping("/api/leaves")
@CrossOrigin(origins = "*")
public class LeaveController {

    @Autowired
    private LeaveService leaveService;

    // Employee: Apply for leave
    @PostMapping("/apply")
    public ResponseEntity<String> applyLeave(@RequestBody LeaveRequestDTO dto) {
        String result = leaveService.applyLeave(dto);
        if (result.startsWith("ERROR:"))
            return ResponseEntity.badRequest().body(result);
        return ResponseEntity.status(HttpStatus.CREATED).body(result);
    }

    // Employee: View own leave history
    @GetMapping("/employee/{empid}")
    public ResponseEntity<List<Leave>> getLeavesByEmployee(@PathVariable int empid) {
        return ResponseEntity.ok(leaveService.getLeavesByEmployee(empid));
    }

    // Admin: View all leaves (optional ?status=PENDING|APPROVED|REJECTED filter)
    @GetMapping("/all")
    public ResponseEntity<List<Leave>> getAllLeaves(@RequestParam(required = false) String status) {
        List<Leave> leaves = (status != null && !status.trim().isEmpty())
            ? leaveService.getLeavesByStatus(status)
            : leaveService.getAllLeaves();
        return ResponseEntity.ok(leaves);
    }

    // Admin: Approve or Reject a leave
    @PutMapping("/{leaveId}/status")
    public ResponseEntity<String> updateLeaveStatus(
            @PathVariable int leaveId,
            @RequestBody LeaveStatusUpdateDTO dto) {
        String result = leaveService.updateLeaveStatus(leaveId, dto);
        if (result.startsWith("ERROR:"))
            return ResponseEntity.badRequest().body(result);
        return ResponseEntity.ok(result);
    }
}