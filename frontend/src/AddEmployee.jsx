import axios from 'axios';
import React, { useState } from 'react';

export default function AddEmployee() {
    let [firstname, setFirstname] = useState("");
    let [middlename, setMiddlename] = useState("");
    let [lastname, setLastname] = useState("");
    let [email, setEmail] = useState("");
    let [gender, setGender] = useState("");
    let [dob, setDob] = useState("");
    let [edu, setEdu] = useState("");
    let [contactno, setContactno] = useState(0);
    let [adharno, setAdharno] = useState(0);
    let [panno, setPanno] = useState("");
    let [caddress, setCaddress] = useState("");
    let [paddress, setPaddress] = useState("");
    let [exp, setExp] = useState(0);
    let [salary, setSalary] = useState(0.0);
    let [joiningdata, SetJoiningdate] = useState("");
    let [reportingmanager, setReportingmanager] = useState("");
    let [status, setStatus] = useState("");
    let [worklocation, setWorklocation] = useState("");
    let [designation, setDesignation] = useState("");
    let [department, setDepartment] = useState("");
    let [profile, setProfile] = useState("");

    let handleprofile = (e) => { let file = e.target.files[0]; setProfile(`./img/${file.name}`); };

    let app = process.env.REACT_APP_SERVER_IP;
 
    let validation = () => {
        if (!firstname || !middlename || !lastname || !email || !gender || !dob || !edu || contactno === 0 || adharno === 0 || !panno || !caddress || !paddress || exp === 0 || salary === 0 || !joiningdata || !reportingmanager || !status ||

            !worklocation || !designation || !department || !profile) { alert("Please fill all fields"); return false; }

        if (!/^[A-Za-z]{2,13}$/.test(firstname)) { alert("Invalid First Name"); return false; }
        if (!/^[A-Za-z]{2,13}$/.test(middlename)) { alert("Invalid Middle Name"); return false; }
        if (!/^[A-Za-z]{2,13}$/.test(lastname)) { alert("Invalid Last Name"); return false; }
        if (!/^[a-z0-9]+@[a-z]+\.[a-z]{2,}$/.test(email)) { alert("Invalid Email"); return false; }
        if (!/^\d{10}$/.test(contactno)) { alert("Invalid Contact Number"); return false; }
        if (!/^\d{12}$/.test(adharno)) { alert("Invalid Aadhar Number"); return false; }
        if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(panno)) { alert("Invalid PAN Number"); return false; }
        return true;
    };

    // let addemp = (e) => {
    //     e.preventDefault();
    //     if (!validation()) return;
    //     axios.post("http://localhost:8080/addemp", { firstname, lastname, middlename, email, contactno, caddress, paddress, department, designation, dob, status, worklocation, joiningdata, salary, exp, gender, panno, adharno, edu, reportingmanager, profile })
    //         .then((res) => { if (res.data === "Employee record added successfully") alert("Employee added successfully! 🎉"); })
    //         .catch(() => alert("Error in post operation..."));
    // };
    //--------------------------------------------------------------------------
    // let addemp = (e) => {
    //     e.preventDefault();
    //     if (!validation()) return;
    //     axios.post(/`${app}/addemp`, { firstname, lastname, middlename, email, contactno, caddress, paddress, department, designation, dob, status, worklocation, joiningdata, salary, exp, gender, panno, adharno, edu, reportingmanager, profile })
    //         .then((res) => {
    //             if (res.data === "Employee record added successfully") {
    //                 alert("Employee added successfully! 🎉");

    //                 // ✅ Reset all fields
    //                 setFirstname(""); setMiddlename(""); setLastname("");
    //                 setEmail(""); setGender(""); setDob("");
    //                 setEdu(""); setContactno(0); setAdharno(0);
    //                 setPanno(""); setCaddress(""); setPaddress("");
    //                 setExp(0); setSalary(0.0); SetJoiningdate("");
    //                 setReportingmanager(""); setStatus("");
    //                 setWorklocation(""); setDesignation("");
    //                 setDepartment(""); setProfile("");

    //                 // ✅ Reset the actual form fields visually
    //                 e.target.reset();
    //             }
    //         })
    //         .catch(() => alert("Error in post operation..."));
    // };

    let addemp = (e) => {
        e.preventDefault();
        if (!validation()) return;

        const form = e.target; // ✅ store reference BEFORE async call

        axios.post(`${app}/addemp`, { firstname, lastname, middlename, email, contactno, caddress, paddress, department, designation, dob, status, worklocation, joiningdata, salary, exp, gender, panno, adharno, edu, reportingmanager, profile })
            .then((res) => {
                if (res.data === "Employee record added successfully") {
                    alert("Employee added successfully! 🎉");

                    setFirstname(""); setMiddlename(""); setLastname("");
                    setEmail(""); setGender(""); setDob("");
                    setEdu(""); setContactno(0); setAdharno(0);
                    setPanno(""); setCaddress(""); setPaddress("");
                    setExp(0); setSalary(0.0); SetJoiningdate("");
                    setReportingmanager(""); setStatus("");
                    setWorklocation(""); setDesignation("");
                    setDepartment(""); setProfile("");

                    form.reset(); // ✅ now works correctly
                }
            })
            .catch(() => alert("Error in post operation..."));
    };

    return (
        <div className="addemp-wrapper">
            <div className="addemp-panel">
                <h3>Add <span>New Employee</span> ✨</h3>
                <form onSubmit={addemp}>
                    <div className="form-section-title">👤 Personal Information</div>
                    <div className="row g-3">
                        <div className="col-md-4"><label className="form-label">First Name</label><input type="text" className="form-control" placeholder="Mukesh" onChange={(e) => setFirstname(e.target.value)} /></div>
                        <div className="col-md-4"><label className="form-label">Middle Name</label><input type="text" className="form-control" placeholder="Shivaji" onChange={(e) => setMiddlename(e.target.value)} /></div>
                        <div className="col-md-4"><label className="form-label">Last Name</label><input type="text" className="form-control" placeholder="Paithankar" onChange={(e) => setLastname(e.target.value)} /></div>
                        <div className="col-md-6"><label className="form-label">Email</label><input type="email" className="form-control" placeholder="mpaithankar01@gmail.com" onChange={(e) => setEmail(e.target.value)} /></div>
                        <div className="col-md-6"><label className="form-label">Contact Number</label><input type="text" className="form-control" placeholder="10-digit number" onChange={(e) => setContactno(e.target.value)} /></div>
                        <div className="col-md-4"><label className="form-label">Gender</label><select className="form-control" onChange={(e) => setGender(e.target.value)}><option value="">Select</option><option value="Male">Male</option><option value="Female">Female</option></select></div>
                        <div className="col-md-4"><label className="form-label">Date of Birth</label><input type="date" className="form-control" onChange={(e) => setDob(e.target.value)} /></div>
                        <div className="col-md-4"><label className="form-label">Education</label><input type="text" className="form-control" placeholder="e.g. B.Tech" onChange={(e) => setEdu(e.target.value)} /></div>
                        <div className="col-md-6"><label className="form-label">Current Address</label><input type="text" className="form-control" placeholder="Street, City" onChange={(e) => setCaddress(e.target.value)} /></div>
                        <div className="col-md-6"><label className="form-label">Permanent Address</label><input type="text" className="form-control" placeholder="Street, City" onChange={(e) => setPaddress(e.target.value)} /></div>
                        <div className="col-md-6"><label className="form-label">Aadhar Number</label><input type="text" className="form-control" placeholder="12-digit" onChange={(e) => setAdharno(e.target.value)} /></div>
                        <div className="col-md-6"><label className="form-label">PAN Number</label><input type="text" className="form-control" placeholder="ABCDE1234F" onChange={(e) => setPanno(e.target.value)} /></div>
                    </div>

                    <div className="form-section-title">💼 Work Information</div>
                    <div className="row g-3">
                        <div className="col-md-4"><label className="form-label">Experience (Yrs)</label><input type="number" className="form-control" placeholder="0" onChange={(e) => setExp(e.target.value)} /></div>
                        <div className="col-md-4"><label className="form-label">Salary (₹)</label><input type="number" className="form-control" placeholder="0" onChange={(e) => setSalary(e.target.value)} /></div>
                        <div className="col-md-4"><label className="form-label">Status</label><select className="form-control" onChange={(e) => setStatus(e.target.value)}><option value="">Select</option><option value="Active">Active</option><option value="Inactive">Inactive</option></select></div>
                        <div className="col-md-4"><label className="form-label">Designation</label><input type="text" className="form-control" placeholder="Software Engineer" onChange={(e) => setDesignation(e.target.value)} /></div>
                        <div className="col-md-4"><label className="form-label">Department</label><input type="text" className="form-control" placeholder="Engineering" onChange={(e) => setDepartment(e.target.value)} /></div>
                        <div className="col-md-4"><label className="form-label">Reporting Manager</label><input type="text" className="form-control" placeholder="Manager name" onChange={(e) => setReportingmanager(e.target.value)} /></div>
                        <div className="col-md-6"><label className="form-label">Work Location</label><input type="text" className="form-control" placeholder="Pune" onChange={(e) => setWorklocation(e.target.value)} /></div>
                        <div className="col-md-6"><label className="form-label">Joining Date</label><input type="date" className="form-control" onChange={(e) => SetJoiningdate(e.target.value)} /></div>
                    </div>

                    <div className="form-section-title">📸 Profile Image</div>
                    <div className="row g-3 align-items-center">
                        <div className="col-md-6"><label className="form-label">Upload Photo</label><input type="file" accept="image/*" className="form-control" onChange={handleprofile} /></div>
                        <div className="col-md-6"><label className="form-label">Preview</label><img src={profile || "https://via.placeholder.com/120x120/f3e8ff/7c3aed?text=📷"} alt="Preview" className="profile-preview" /></div>
                    </div>
                    <div className="mt-4"><button type="submit" className="btn btn-primary">Add Employee 🎉</button></div>
                </form>
            </div>
        </div>
    );
}
