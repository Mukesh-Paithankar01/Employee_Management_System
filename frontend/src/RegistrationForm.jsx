import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function RegistrationForm() {
    let [isRegister, setIsRegister] = useState(true);
    let [empid, setEmpid] = useState("");
    let [firstname, setFirstname] = useState("");
    let [lastname, setLastname] = useState("");
    let [email, setEmail] = useState("");
    let [gender, setGender] = useState("");
    let [contactno, setContactno] = useState("");
    let [role, setRole] = useState("");
    let [username, setUsername] = useState("");
    let [password, setPassword] = useState("");
    let [confirmpassword, setConfirmpassword] = useState("");
    let navigate = useNavigate();

    let switchToLogin = () => { setUsername(""); setPassword(""); setIsRegister(false); };
    let switchToRegister = () => { setUsername(""); setPassword(""); setIsRegister(true); };

    let app = process.env.REACT_APP_SERVER_IP;

    let validregistraion = () => {
        if (!empid || !firstname || !lastname || !email || !gender || !contactno || !role || !username || !password || !confirmpassword) { alert("Please fill all fields"); return false; }
        if (!/^[A-Za-z]{2,13}$/.test(firstname)) { alert("Invalid first name"); return false; }
        if (!/^[A-Za-z]{2,13}$/.test(lastname)) { alert("Invalid last name"); return false; }
        if (!/^\S+@\S+\.\S+$/.test(email)) { alert("Invalid email"); return false; }
        if (!/^\d{10}$/.test(contactno)) { alert("Enter valid 10-digit contact"); return false; }
        if (!/^[A-Za-z0-9]{4,15}$/.test(username)) { alert("Invalid username"); return false; }
        if (password !== confirmpassword) { alert("Passwords do not match"); return false; }
        return true;
    };

    let register = (event) => {
        event.preventDefault();
        if (validregistraion()) {
            axios.get(`${app}/findbyempid?empid=${empid}`)
                .then((res) => {
                    if (!res.data) { alert("Please enter valid empid"); return; }
                    axios.post(`${app}/register`, { firstname, lastname, gender, contactno, email, empid, role, username, password })
                        .then((res) => { alert(res.data); if (res.data === "Registration Successful") setIsRegister(false); })
                        .catch(() => alert("Error in Registration Operation"));
                }).catch(() => alert("Error fetching employee ID"));
        }
    };

    let login = (event) => {
        event.preventDefault();
        if (!username || !password) { alert("Please enter username and password"); return; }
        axios.post(`${app}/login`, { username, password })
            .then((res) => {
                if (res.data) {
                    alert("Login successful 🎉");
                    localStorage.setItem("userinfo", JSON.stringify(res.data));
                    localStorage.setItem("loggedin", "true");
                    navigate(res.data.role.toLowerCase() === "admin" ? "/admindashboard" : "/employeedashboard");
                }
            }).catch(() => alert("Invalid username or password"));
    };

    return (
        <div className="auth-wrapper">
            {isRegister ? (
                <div className="auth-panel">
                    <h2>🚀 <span>Create Your Account</span></h2>
                    <form className="row g-3" onSubmit={register}>
                        <div className="form-section-title">Personal Info</div>
                        <div className="col-md-6"><label className="form-label">Employee ID</label>
                            <input type="text" className="form-control" placeholder="e.g. EMP001" onChange={(e) => setEmpid(e.target.value)} /></div>
                        <div className="col-md-6"><label className="form-label">First Name</label><input type="text" className="form-control" placeholder="Mukesh" onChange={(e) => setFirstname(e.target.value)} /></div>
                        <div className="col-md-6"><label className="form-label">Last Name</label><input type="text" className="form-control" placeholder="Paithankar" onChange={(e) => setLastname(e.target.value)} /></div>
                        <div className="col-md-6"><label className="form-label">Email</label><input type="email" className="form-control" placeholder="mpaithankar01@gmail.com" onChange={(e) => setEmail(e.target.value)} /></div>
                        <div className="col-md-6"><label className="form-label">Gender</label>
                            <select className="form-control" onChange={(e) => setGender(e.target.value)}>
                                <option value="">Select Gender</option><option value="male">Male</option><option value="female">Female</option>
                            </select>
                        </div>
                        <div className="col-md-6"><label className="form-label">Contact Number</label><input type="text" className="form-control" placeholder="10-digit number" onChange={(e) => setContactno(e.target.value)} /></div>
                        <div className="form-section-title">Account Setup</div>
                        <div className="col-md-6"><label className="form-label">Role</label>
                            <select className="form-control" onChange={(e) => setRole(e.target.value)}>
                                <option value="">Select Role</option><option value="admin">Admin</option><option value="employee">Employee</option>
                            </select>
                        </div>
                        <div className="col-md-6"><label className="form-label">Username</label><input type="text" className="form-control" placeholder="Choose a username" onChange={(e) => setUsername(e.target.value)} /></div>
                        <div className="col-md-6"><label className="form-label">Password</label><input type="password" className="form-control" placeholder="Create a password" onChange={(e) => setPassword(e.target.value)} /></div>
                        <div className="col-md-6"><label className="form-label">Confirm Password</label><input type="password" className="form-control" placeholder="Confirm your password" onChange={(e) => setConfirmpassword(e.target.value)} /></div>
                        <div className="col-12 d-flex gap-3 flex-wrap mt-2">
                            <button type="submit" className="btn btn-primary">Register Now 🎉</button>
                            <button type="button" className="btn btn-secondary" onClick={switchToLogin}>Already have an account?</button>
                        </div>
                    </form>
                </div>
            ) : (
                <div className="login-panel">
                    <h3>Welcome <span>Back! 👋</span></h3>
                    <form onSubmit={login}>
                        <div className="mb-4"><label className="form-label">Username</label><input type="text" className="form-control" placeholder="Enter your username" onChange={(e) => setUsername(e.target.value)} /></div>
                        <div className="mb-4"><label className="form-label">Password</label><input type="password" className="form-control" placeholder="Enter your password" onChange={(e) => setPassword(e.target.value)} /></div>
                        <div className="d-grid gap-3">
                            <button type="submit" className="btn btn-primary">Login ✨</button>
                            <button type="button" className="btn btn-secondary" onClick={switchToRegister}>New here? Create Account</button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}
