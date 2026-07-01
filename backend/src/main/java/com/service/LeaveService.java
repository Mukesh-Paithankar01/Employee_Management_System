package com.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.dto.LeaveRequestDTO;
import com.dto.LeaveStatusUpdateDTO;
import com.entity.Employee;
import com.entity.Leave;
import com.entity.Leave.LeaveStatus;
import com.repository.EmployeeRepository;
import com.repository.LeaveRepository;

@Service
public class LeaveService {

    @Autowired
    private LeaveRepository leaveRepository;

    @Autowired
    private EmployeeRepository employeeRepository;

    public String applyLeave(LeaveRequestDTO dto) {
        Employee employee = employeeRepository.findById(dto.getEmpid()).orElse(null);
        if (employee == null)
            return "ERROR: No employee found with ID " + dto.getEmpid();
        if (dto.getLeaveType() == null || dto.getLeaveType().trim().isEmpty())
            return "ERROR: Leave type is required.";
        if (dto.getStartDate() == null || dto.getEndDate() == null)
            return "ERROR: Start date and end date are required.";
        if (dto.getStartDate().isAfter(dto.getEndDate()))
            return "ERROR: Start date cannot be after end date.";
        if (dto.getStartDate().isBefore(LocalDate.now()))
            return "ERROR: Start date cannot be in the past.";
        if (dto.getReason() == null || dto.getReason().trim().isEmpty())
            return "ERROR: Reason is required.";

        Leave leave = new Leave();
        leave.setEmployee(employee);
        leave.setLeaveType(dto.getLeaveType().trim());
        leave.setStartDate(dto.getStartDate());
        leave.setEndDate(dto.getEndDate());
        leave.setReason(dto.getReason().trim());
        leave.setStatus(LeaveStatus.PENDING);
        leave.setAppliedOn(LocalDate.now());

        leaveRepository.save(leave);
        return "Leave application submitted successfully.";
    }

    public List<Leave> getLeavesByEmployee(int empid) {
        return leaveRepository.findByEmployee_EmpidOrderByAppliedOnDesc(empid);
    }

    public List<Leave> getAllLeaves() {
        return leaveRepository.findAllByOrderByAppliedOnDesc();
    }

    public String updateLeaveStatus(int leaveId, LeaveStatusUpdateDTO dto) {
        Leave leave = leaveRepository.findById(leaveId).orElse(null);
        if (leave == null)
            return "ERROR: No leave request found with ID " + leaveId;
        if (leave.getStatus() != LeaveStatus.PENDING)
            return "ERROR: Leave request has already been " + leave.getStatus().name().toLowerCase() + ".";

        String statusStr = dto.getStatus();
        if (statusStr == null || statusStr.trim().isEmpty())
            return "ERROR: Status is required (APPROVED or REJECTED).";

        LeaveStatus newStatus;
        try {
            newStatus = LeaveStatus.valueOf(statusStr.trim().toUpperCase());
        } catch (IllegalArgumentException e) {
            return "ERROR: Invalid status. Use APPROVED or REJECTED.";
        }
        if (newStatus == LeaveStatus.PENDING)
            return "ERROR: Cannot set status back to PENDING.";

        leave.setStatus(newStatus);
        if (dto.getAdminRemarks() != null && !dto.getAdminRemarks().trim().isEmpty())
            leave.setAdminRemarks(dto.getAdminRemarks().trim());

        leaveRepository.save(leave);
        return "Leave request " + newStatus.name().toLowerCase() + " successfully.";
    }

    public List<Leave> getLeavesByStatus(String statusStr) {
        try {
            LeaveStatus status = LeaveStatus.valueOf(statusStr.trim().toUpperCase());
            return leaveRepository.findByStatusOrderByAppliedOnDesc(status);
        } catch (IllegalArgumentException e) {
            return List.of();
        }
    }
}