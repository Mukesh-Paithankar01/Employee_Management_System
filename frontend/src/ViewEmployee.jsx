import axios from 'axios';
import React, { useEffect, useState } from 'react';

export default function ViewEmployee() {
    let [employees, setEmployees] = useState([]);
    let [showform, setShowform] = useState(false);
    let [reload, setreload] = useState(false);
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
    let [empid, setEmpid] = useState("");
    let [searchby, setSearchby] = useState("");
    let [keyword, setKeyword] = useState("");
    let [searchresult, setSearchresult] = useState([]);

    let app = process.env.REACT_APP_SERVER_IP;

    let deleteemp = (id) => {
        if (!window.confirm("Delete this employee?")) return;
        axios.delete(`${app}/deletebyempid?empid=${id}`)
            .then((res) => { if (res.data === "Employee record deleted successfully") { alert(res.data); setreload(!reload); } })
            .catch(() => alert("Error in delete operation"));
    };
    useEffect(() => { axios.get(`${app}/findallemp`).then((res) => setEmployees(res.data)).catch(() => alert("Error fetching")); }, [reload]);
    let readytoupdate = (e) => {
        setShowform(true); setEmpid(e.empid); setFirstname(e.firstname); setMiddlename(e.middlename); setLastname(e.lastname);
        setEmail(e.email); setGender(e.gender); setDob(e.dob); setEdu(e.edu); setContactno(e.contactno); setAdharno(e.adharno);
        setPanno(e.panno); setCaddress(e.caddress); setPaddress(e.paddress); setExp(e.exp); setSalary(e.salary);
        SetJoiningdate(e.joiningdata); setReportingmanager(e.reportingmanager); setStatus(e.status);
        setWorklocation(e.worklocation); setDesignation(e.designation); setDepartment(e.department); setProfile(e.profile);
    };
    let updateemp = (e) => {
        e.preventDefault();
        axios.put(`${app}/updateemp?empid=${empid}`, { firstname, lastname, middlename, email, contactno, caddress, paddress, department, designation, dob, status, worklocation, joiningdata, salary, exp, gender, panno, adharno, edu, reportingmanager, profile })
            .then((res) => { if (res.data === "Employee record updated successfully") { alert("Updated successfully! ✨"); setShowform(false); setreload(!reload); } });
    };
    let searchemp = () => {
        let url;
        if (searchby === "firstname") url = `${app}/firstname?firstname=${keyword}`;
        else if (searchby === "lastname") url = `${app}/lastname?lastname=${keyword}`;
        else if (searchby === "department") url = `${app}/department?department=${keyword}`;
        else if (searchby === "designation") url = `${app}/designation?designation=${keyword}`;
        else if (searchby === "empid") url = `${app}/findbyempid?empid=${parseInt(keyword)}`;
        else { alert("Please select valid search criteria"); return; }
        axios.get(url).then((res) => {
            if (!res.data || res.data.length === 0) alert("No matching record found");
            else setSearchresult(Array.isArray(res.data) ? res.data : [res.data]);
        }).catch(() => alert("Error in get operation"));
    };
    let displayList = searchresult.length > 0 ? searchresult : employees;

    return (
        <div>
            <div className="emp-search-bar">
                <label>🔍 Search By:</label>
                <select onChange={(e) => { setSearchby(e.target.value); setSearchresult([]); }}>
                    <option value="">— Select —</option>
                    <option value="firstname">First Name</option><option value="lastname">Last Name</option>
                    <option value="department">Department</option><option value="designation">Designation</option>
                    <option value="empid">Employee ID</option>
                </select>
                {searchby && (<><input type="text" placeholder={`Enter ${searchby}...`} onChange={(e) => setKeyword(e.target.value)} /><button className="search-btn" onClick={searchemp}>Search ✨</button></>)}
                {searchresult.length > 0 && <button style={{ background: 'rgba(124,58,237,0.08)', border: '1.5px solid rgba(124,58,237,0.2)', color: '#7c3aed', fontSize: '0.82rem', fontWeight: '600', padding: '8px 18px', borderRadius: '50px', cursor: 'pointer' }} onClick={() => setSearchresult([])}>Clear</button>}
            </div>
            <div className="emp-grid">
                <div className="row g-4">
                    {displayList.map((e, i) => (
                        <div key={i} className="col-lg-3 col-md-4 col-sm-6">
                            <div className="emp-card">
                                <img src={e.profile || "https://via.placeholder.com/300x200/f3e8ff/7c3aed?text=👤"} className="emp-card-img" alt="profile" />
                                <div className="emp-card-body">
                                    <h5>{e.firstname} {e.middlename} {e.lastname}</h5>
                                    <div className="emp-card-info">📱 <strong>{e.contactno}</strong></div>
                                    <div className="emp-card-info">✉️ <strong>{e.email}</strong></div>
                                    <div className="emp-card-info">🏢 <strong>{e.department}</strong></div>
                                    <div className="emp-card-info">💼 <strong>{e.designation}</strong></div>
                                    <div className="emp-card-info">📍 <strong>{e.worklocation}</strong></div>
                                    <div className="emp-card-actions">
                                        <button className="btn-update" onClick={() => readytoupdate(e)}>✏️ Edit</button>
                                        <button className="btn-delete" onClick={() => deleteemp(e.empid)}>🗑️ Delete</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                    {displayList.length === 0 && <div className="col-12 text-center" style={{ padding: '4rem 0', color: '#9ca3af' }}><div style={{ fontSize: '3rem', marginBottom: '1rem' }}>👥</div><p>No employees found.</p></div>}
                </div>
            </div>

            {showform && (
                <div className="ems-modal-overlay">
                    <div className="ems-modal">
                        <div className="ems-modal-header">
                            <h5>✨ Update Employee Record</h5>
                            <button className="ems-modal-close" onClick={() => setShowform(false)}>✕</button>
                        </div>
                        <div className="ems-modal-body">
                            <form onSubmit={updateemp}>
                                <div className="form-section-title">👤 Personal Information</div>
                                <div className="row g-3">
                                    <div className="col-md-4"><label className="form-label">First Name</label><input type="text" value={firstname} className="form-control" onChange={(e) => setFirstname(e.target.value)} /></div>
                                    <div className="col-md-4"><label className="form-label">Middle Name</label><input type="text" value={middlename} className="form-control" onChange={(e) => setMiddlename(e.target.value)} /></div>
                                    <div className="col-md-4"><label className="form-label">Last Name</label><input type="text" value={lastname} className="form-control" onChange={(e) => setLastname(e.target.value)} /></div>
                                    <div className="col-md-6"><label className="form-label">Email</label><input type="email" value={email} className="form-control" onChange={(e) => setEmail(e.target.value)} /></div>
                                    <div className="col-md-6"><label className="form-label">Contact Number</label><input type="text" value={contactno} className="form-control" onChange={(e) => setContactno(e.target.value)} /></div>
                                    <div className="col-md-4"><label className="form-label">Gender</label><select className="form-control" value={gender} onChange={(e) => setGender(e.target.value)}><option value="">Select</option><option value="Male">Male</option><option value="Female">Female</option></select></div>
                                    <div className="col-md-4"><label className="form-label">Date of Birth</label><input type="date" value={dob} className="form-control" onChange={(e) => setDob(e.target.value)} /></div>
                                    <div className="col-md-4"><label className="form-label">Education</label><input type="text" value={edu} className="form-control" onChange={(e) => setEdu(e.target.value)} /></div>
                                    <div className="col-md-6"><label className="form-label">Current Address</label><input type="text" value={caddress} className="form-control" onChange={(e) => setCaddress(e.target.value)} /></div>
                                    <div className="col-md-6"><label className="form-label">Permanent Address</label><input type="text" value={paddress} className="form-control" onChange={(e) => setPaddress(e.target.value)} /></div>
                                    <div className="col-md-6"><label className="form-label">Aadhar Number</label><input type="text" value={adharno} className="form-control" onChange={(e) => setAdharno(e.target.value)} /></div>
                                    <div className="col-md-6"><label className="form-label">PAN Number</label><input type="text" value={panno} className="form-control" onChange={(e) => setPanno(e.target.value)} /></div>
                                </div>
                                <div className="form-section-title">💼 Work Information</div>
                                <div className="row g-3">
                                    <div className="col-md-4"><label className="form-label">Experience (Yrs)</label><input type="number" value={exp} className="form-control" onChange={(e) => setExp(e.target.value)} /></div>
                                    <div className="col-md-4"><label className="form-label">Salary (₹)</label><input type="number" value={salary} className="form-control" onChange={(e) => setSalary(e.target.value)} /></div>
                                    <div className="col-md-4"><label className="form-label">Status</label><select className="form-control" value={status} onChange={(e) => setStatus(e.target.value)}><option value="">Select</option><option value="Active">Active</option><option value="Inactive">Inactive</option></select></div>
                                    <div className="col-md-4"><label className="form-label">Designation</label><input type="text" value={designation} className="form-control" onChange={(e) => setDesignation(e.target.value)} /></div>
                                    <div className="col-md-4"><label className="form-label">Department</label><input type="text" value={department} className="form-control" onChange={(e) => setDepartment(e.target.value)} /></div>
                                    <div className="col-md-4"><label className="form-label">Reporting Manager</label><input type="text" value={reportingmanager} className="form-control" onChange={(e) => setReportingmanager(e.target.value)} /></div>
                                    <div className="col-md-6"><label className="form-label">Work Location</label><input type="text" value={worklocation} className="form-control" onChange={(e) => setWorklocation(e.target.value)} /></div>
                                    <div className="col-md-6"><label className="form-label">Joining Date</label><input type="date" value={joiningdata} className="form-control" onChange={(e) => SetJoiningdate(e.target.value)} /></div>
                                </div>
                                <div className="form-section-title">📸 Profile Image</div>
                                <div className="row g-3 align-items-center">
                                    <div className="col-md-6"><label className="form-label">Upload New Photo</label><input type="file" accept="image/*" className="form-control" onChange={(e) => setProfile(`./img/${e.target.files[0].name}`)} /></div>
                                    <div className="col-md-6"><label className="form-label">Preview</label><img src={profile || "https://via.placeholder.com/120x120/f3e8ff/7c3aed?text=📷"} alt="Preview" className="profile-preview" /></div>
                                </div>
                                <div className="mt-4 d-flex gap-3">
                                    <button type="submit" className="btn btn-primary">Update Employee ✨</button>
                                    <button type="button" className="btn btn-secondary" onClick={() => setShowform(false)}>Cancel</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
