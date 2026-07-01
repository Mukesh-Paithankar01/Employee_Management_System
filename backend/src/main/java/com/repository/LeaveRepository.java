package com.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.entity.Leave;
import com.entity.Leave.LeaveStatus;

@Repository
public interface LeaveRepository extends JpaRepository<Leave, Integer> {

    List<Leave> findByEmployee_EmpidOrderByAppliedOnDesc(int empid);

    List<Leave> findByStatusOrderByAppliedOnDesc(LeaveStatus status);

    List<Leave> findAllByOrderByAppliedOnDesc();
}