package com.dto;

public class LeaveStatusUpdateDTO {

    private String status;
    private String adminRemarks;

    public LeaveStatusUpdateDTO() {}

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getAdminRemarks() { return adminRemarks; }
    public void setAdminRemarks(String adminRemarks) { this.adminRemarks = adminRemarks; }
}