package com.controller;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.dto.UserDTO;
import com.entity.User;
import com.service.UserService;

@RestController
@CrossOrigin(origins = "*") 
public class UserController {
	@Autowired
	UserService service;

	@PostMapping("/register")
	public String registeruser(@RequestBody User u) {

		return service.register(u);
	}

	@PostMapping("/login")
	public ResponseEntity<?> login(@RequestBody UserDTO userdto) 
	{
		if(userdto.getUsername().equals("admin") && 
				userdto.getPassword().equals("admin@123"))
		{
			//role is admin
			 User adminuser = new User();
			 adminuser.setRole("admin");
			 adminuser.setUsername("admin");
			 return ResponseEntity.ok(adminuser);
			
		}
		
	else {
		User existinguser=service.login(userdto);
		if(existinguser!=null)
		{
			return ResponseEntity.ok(existinguser);
		}
		else {
			return ResponseEntity
					.status(HttpStatus.UNAUTHORIZED)
					.body("Invalid username and password..");
		}	
	}
	}
}
