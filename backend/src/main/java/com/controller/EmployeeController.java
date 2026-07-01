package com.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.web.bind.annotation.RestController;

import com.entity.Employee;
import com.service.EmployeeService;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PostMapping;

@RestController
@CrossOrigin(origins = "*") 
public class EmployeeController {
	@Autowired
	EmployeeService service;
	
	// add single record
	@PostMapping("/addemp")
	public String addemp(@RequestBody Employee e)
	{
		return service.addemp(e);
	}
	
	// add multiple employees
//	@PostMapping("/addemplist")
//	public String addemplist(@RequestBody List<Employee> elist)
//	{
//	    return service.addemplist(elist);
//	}
	
	// find all emp
	 @GetMapping("/findallemp")
	    public List<Employee> findallemp() 
	 {
	        return service.findallemp();
	 }
	
	 // find by id
	@GetMapping("/findbyempid")
	public Employee findbyempid(@RequestParam int empid) {
		return service.findbyempid(empid);
	}
	
	//delete by id
	@DeleteMapping("/deletebyempid")
	public String deletebyempid(@RequestParam int empid)
	{
		return service.deletebyempid(empid);
	}
	
	// update emp
	@PutMapping("/updateemp")
	public String updateemp(@RequestParam int empid, @RequestBody Employee newemp) 
	{	
		return service.updateemp(empid, newemp);
	}
	
	@GetMapping("/firstname")
	public List<Employee>firstname(@RequestParam String firstname)
	{
		return service.findbyfirstname(firstname);
	}
	
	@GetMapping("/lastname")
	public List<Employee>lastname(@RequestParam String lastname)
	{
		return service.findbylastname(lastname);
	}
	
	@GetMapping("/department")
	public List<Employee>department(@RequestParam String department)
	{
		return service.findByDepartment(department);
	}
	
	@GetMapping("/designation")
	public List<Employee> designation(@RequestParam String designation)
	{
		return service.findByDesignation(designation);
	}	
}
