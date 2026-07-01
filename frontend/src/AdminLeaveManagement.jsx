import React, { useEffect, useState } from 'react';
import axios from 'axios';

const STATUS_STYLES = {
  PENDING: { cls: 'badge-pending', label: '⏳ Pending' },
  APPROVED: { cls: 'badge-approved', label: '✅ Approved' },
  REJECTED: { cls: 'badge-rejected', label: '❌ Rejected' },
};

export default function AdminLeaveManagement() {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('ALL');
  const [modal, setModal] = useState(null);
  const [remarks, setRemarks] = useState('');
  const [actionLoading, setActLoad] = useState(false);
  const [toast, setToast] = useState(null);

  const app = process.env.REACT_APP_SERVER_IP;

  useEffect(() => { fetchAll(); }, []);

  async function fetchAll() {
    setLoading(true); setError('');
    try {
      const r = await axios.get(`${app}/api/leaves/all`);
      setLeaves(r.data);
    } catch { setError('Failed to load leave requests.'); }
    finally { setLoading(false); }
  }

  async function confirmAction() {
    setActLoad(true);
    try {
      await axios.put(`${app}/api/leaves/${modal.leave.leaveId}/status`, {
        status: modal.action, adminRemarks: remarks.trim(),
      });
      showToast(`Leave ${modal.action.toLowerCase()} successfully!`);
      setModal(null); setRemarks(''); fetchAll();
    } catch (err) {
      showToast(err.response?.data || 'Action failed.', true);
    } finally { setActLoad(false); }
  }

  function showToast(msg, isError = false) {
    setToast({ msg, isError });
    setTimeout(() => setToast(null), 3500);
  }

  const filtered = filter === 'ALL' ? leaves : leaves.filter(l => l.status === filter);
  const cnt = s => leaves.filter(l => l.status === s).length;
  const days = (s, e) => Math.ceil((new Date(e) - new Date(s)) / 86400000) + 1;

  return (
    <div className="leave-page-wrapper">
      {toast && (
        <div className={`lv-toast ${toast.isError ? 'toast-error' : 'toast-success'}`}>{toast.msg}</div>
      )}

      <div className="leave-history-container">
        <div className="leave-history-header">
          <div>
            <h2>🛡️ Leave Management</h2>
            <p>Review and manage all employee leave requests</p>
          </div>
          <div className="lv-stat-chips">
            <span className="lv-stat-chip">⏳ {cnt('PENDING')} Pending</span>
            <span className="lv-stat-chip">✅ {cnt('APPROVED')} Approved</span>
            <span className="lv-stat-chip">❌ {cnt('REJECTED')} Rejected</span>
          </div>
        </div>

        <div className="leave-filter-tabs">
          {['ALL', 'PENDING', 'APPROVED', 'REJECTED'].map(s => (
            <button key={s} className={`lv-filter-tab ${filter === s ? 'active' : ''}`} onClick={() => setFilter(s)}>
              {s} ({s === 'ALL' ? leaves.length : cnt(s)})
            </button>
          ))}
        </div>

        {loading && <div className="lv-loading"><div className="lv-spinner large"></div><p>Loading...</p></div>}
        {error && <div className="leave-alert leave-alert-error">{error}</div>}

        {!loading && !error && filtered.length === 0 && (
          <div className="lv-empty"><span style={{ fontSize: '3rem' }}>📭</span><p>No leave requests found.</p></div>
        )}

        {!loading && !error && filtered.length > 0 && (
          <div className="lv-table-wrapper">
            <table className="lv-table">
              <thead>
                <tr>
                  <th>#</th><th>Employee</th><th>Dept</th><th>Leave Type</th>
                  <th>Start</th><th>End</th><th>Days</th><th>Reason</th>
                  <th>Applied On</th><th>Status</th><th>Remarks</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((l, i) => {
                  const s = STATUS_STYLES[l.status] || STATUS_STYLES.PENDING;
                  const emp = l.employee || {};
                  return (
                    <tr key={l.leaveId}>
                      <td>{i + 1}</td>
                      <td>
                        <div className="lv-emp-cell">
                          <strong>{emp.firstname} {emp.lastname}</strong>
                          <span className="lv-emp-id">ID: {emp.empid}</span>
                        </div>
                      </td>
                      <td>{emp.department || '—'}</td>
                      <td><span className="lv-type-chip">{l.leaveType}</span></td>
                      <td>{l.startDate}</td>
                      <td>{l.endDate}</td>
                      <td><strong>{days(l.startDate, l.endDate)}</strong></td>
                      <td className="lv-reason-cell" title={l.reason}>
                        {l.reason?.length > 35 ? l.reason.slice(0, 35) + '…' : l.reason}
                      </td>
                      <td>{l.appliedOn}</td>
                      <td><span className={`lv-status-badge ${s.cls}`}>{s.label}</span></td>
                      <td>{l.adminRemarks || <span className="lv-none">—</span>}</td>
                      <td>
                        {l.status === 'PENDING' ? (
                          <div className="lv-action-btns">
                            <button className="lv-btn-approve" onClick={() => { setModal({ leave: l, action: 'APPROVED' }); setRemarks(''); }}>✅ Approve</button>
                            <button className="lv-btn-reject" onClick={() => { setModal({ leave: l, action: 'REJECTED' }); setRemarks(''); }}>❌ Reject</button>
                          </div>
                        ) : <span className="lv-none">—</span>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Confirmation Modal */}
      {modal && (
        <div className="lv-modal-overlay" onClick={() => setModal(null)}>
          <div className="lv-modal" onClick={e => e.stopPropagation()}>
            <div className="lv-modal-icon">{modal.action === 'APPROVED' ? '✅' : '❌'}</div>
            <h3>{modal.action === 'APPROVED' ? 'Approve Leave' : 'Reject Leave'}</h3>
            <p>
              <strong>{modal.action === 'APPROVED' ? 'Approving' : 'Rejecting'}</strong> leave for{' '}
              <strong>{modal.leave.employee?.firstname} {modal.leave.employee?.lastname}</strong>
              {' '}— {modal.leave.leaveType} ({days(modal.leave.startDate, modal.leave.endDate)} day(s))
            </p>
            <div className="lv-modal-remarks">
              <label>Remarks <span style={{ color: '#9ca3af', fontSize: '0.8rem' }}>(optional)</span></label>
              <textarea value={remarks} onChange={e => setRemarks(e.target.value)}
                placeholder="Add any remarks for the employee..." rows={3} className="leave-textarea" />
            </div>
            <div className="lv-modal-actions">
              <button className="lv-btn-cancel" onClick={() => setModal(null)} disabled={actionLoading}>Cancel</button>
              <button
                className={modal.action === 'APPROVED' ? 'lv-btn-approve lv-btn-confirm' : 'lv-btn-reject lv-btn-confirm'}
                onClick={confirmAction} disabled={actionLoading}>
                {actionLoading ? <span className="lv-spinner small"></span>
                  : `Confirm ${modal.action === 'APPROVED' ? 'Approval' : 'Rejection'}`}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}