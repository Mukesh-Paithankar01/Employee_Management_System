import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const STATUS_STYLES = {
  PENDING:  { cls: 'badge-pending',  label: '⏳ Pending' },
  APPROVED: { cls: 'badge-approved', label: '✅ Approved' },
  REJECTED: { cls: 'badge-rejected', label: '❌ Rejected' },
};

export default function LeaveHistory() {
  const user  = JSON.parse(localStorage.getItem('userinfo'));
  const empid = user?.empid;

  const [leaves, setLeaves]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');
  const [filter, setFilter]   = useState('ALL');

  const app = process.env.REACT_APP_SERVER_IP;

  useEffect(() => {
    if (!empid) { setError('Employee ID not found. Please log in again.'); setLoading(false); return; }
    axios.get(`${app}/api/leaves/employee/${empid}`)
      .then(r => setLeaves(r.data))
      .catch(() => setError('Failed to load leave history. Please try again.'))
      .finally(() => setLoading(false));
  }, [empid]);

  const filtered = filter === 'ALL' ? leaves : leaves.filter(l => l.status === filter);
  const cnt = s => leaves.filter(l => l.status === s).length;
  const days = (s, e) => Math.ceil((new Date(e) - new Date(s)) / 86400000) + 1;

  return (
    <div className="leave-page-wrapper">
      <div className="leave-history-container">
        <div className="leave-history-header">
          <div>
            <h2>📁 My Leave History</h2>
            <p>Track the status of all your leave applications</p>
          </div>
          <Link to="/applyleave" className="leave-apply-btn">➕ Apply New Leave</Link>
        </div>

        <div className="leave-filter-tabs">
          {['ALL','PENDING','APPROVED','REJECTED'].map(s => (
            <button key={s} className={`lv-filter-tab ${filter===s?'active':''}`} onClick={()=>setFilter(s)}>
              {s==='ALL'?`All (${leaves.length})`:
               s==='PENDING'?`⏳ Pending (${cnt('PENDING')})`:
               s==='APPROVED'?`✅ Approved (${cnt('APPROVED')})`:
               `❌ Rejected (${cnt('REJECTED')})`}
            </button>
          ))}
        </div>

        {loading && <div className="lv-loading"><div className="lv-spinner large"></div><p>Loading...</p></div>}
        {error   && <div className="leave-alert leave-alert-error">{error}</div>}

        {!loading && !error && filtered.length === 0 && (
          <div className="lv-empty">
            <span style={{fontSize:'3rem'}}>📭</span>
            <p>No {filter!=='ALL'?filter.toLowerCase():''} leave requests found.</p>
          </div>
        )}

        {!loading && !error && filtered.length > 0 && (
          <div className="lv-table-wrapper">
            <table className="lv-table">
              <thead>
                <tr>
                  <th>#</th><th>Leave Type</th><th>Start Date</th><th>End Date</th>
                  <th>Days</th><th>Reason</th><th>Applied On</th><th>Status</th><th>Remarks</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((l, i) => {
                  const s = STATUS_STYLES[l.status] || STATUS_STYLES.PENDING;
                  return (
                    <tr key={l.leaveId}>
                      <td>{i+1}</td>
                      <td><span className="lv-type-chip">{l.leaveType}</span></td>
                      <td>{l.startDate}</td>
                      <td>{l.endDate}</td>
                      <td><strong>{days(l.startDate,l.endDate)}</strong></td>
                      <td className="lv-reason-cell" title={l.reason}>
                        {l.reason?.length>40?l.reason.slice(0,40)+'…':l.reason}
                      </td>
                      <td>{l.appliedOn}</td>
                      <td><span className={`lv-status-badge ${s.cls}`}>{s.label}</span></td>
                      <td>{l.adminRemarks||<span className="lv-none">—</span>}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}