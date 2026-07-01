package com.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.entity.User;

@Repository
public interface UserRepository extends JpaRepository<User, Integer>{
	
	//Derived Method.
	public User findByUsername(String username);
	
	//empid
	public User findByEmpid(int empid);

}
