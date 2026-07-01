import axios from 'axios';
import React, { useState, useEffect } from 'react';

export default function ShowEmployee() {
    let app = process.env.REACT_APP_SERVER_IP;
    let [searchby, setSearchby] = useState("");
    let [keyword, setKeyword] = useState("");
    let [data, setData] = useState([]);
    let getAllEmployees = () => { axios.get(`${app}/findallemp`).then((res) => setData(res.data)).catch(() => alert("Error fetching employees")); };
    useEffect(() => { getAllEmployees(); }, []);
    let searchemp = () => {
        let url;
        if (searchby === "firstname") url = `${app}/firstname?firstname=${keyword}`;
        else if (searchby === "lastname") url = `${app}/lastname?lastname=${keyword}`;
        else if (searchby === "department") url = `${app}/department?department=${keyword}`;
        else if (searchby === "designation") url = `${app}/designation?designation=${keyword}`;
        else if (searchby === "empid") url = `${app}/findbyempid?empid=${parseInt(keyword)}`;
        else { alert("Please select search criteria"); return; }
        axios.get(url).then((res) => {
            let result = Array.isArray(res.data) ? res.data : (res.data ? [res.data] : []);
            if (result.length === 0) { alert("No match found. Showing all."); getAllEmployees(); }
            else setData(result);
        }).catch(() => alert("Error in search"));
    };
    return (
        <div>
            <div className="emp-search-bar">
                <label>🔍 Search By:</label>
                <select onChange={(e) => setSearchby(e.target.value)}>
                    <option value="">— Select —</option>
                    <option value="firstname">First Name</option><option value="lastname">Last Name</option>
                    <option value="department">Department</option><option value="designation">Designation</option>
                    <option value="empid">Employee ID</option>
                </select>
                {searchby && (<><input type="text" placeholder={`Enter ${searchby}...`} onChange={(e) => setKeyword(e.target.value)} /><button className="search-btn" onClick={searchemp}>Search ✨</button></>)}
                <button style={{ background: 'rgba(124,58,237,0.08)', border: '1.5px solid rgba(124,58,237,0.2)', color: '#7c3aed', fontSize: '0.82rem', fontWeight: '600', padding: '8px 18px', borderRadius: '50px', cursor: 'pointer' }} onClick={getAllEmployees}>Reset</button>
            </div>
            <div className="emp-grid">
                <div className="row g-4">
                    {data.map((e, i) => (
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
                                </div>
                            </div>
                        </div>
                    ))}
                    {data.length === 0 && <div className="col-12 text-center" style={{ padding: '4rem 0', color: '#9ca3af' }}><div style={{ fontSize: '3rem', marginBottom: '1rem' }}>👥</div><p>No employees found.</p></div>}
                </div>
            </div>
        </div>
    );
}
