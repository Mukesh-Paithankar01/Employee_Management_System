import React, { useState } from 'react';
import axios from 'axios';

const LEAVE_TYPES = ['Sick Leave', 'Casual Leave', 'Earned Leave', 'Maternity Leave', 'Paternity Leave', 'Unpaid Leave'];

export default function ApplyLeave() {
  const user = JSON.parse(localStorage.getItem('userinfo'));
  const empid = user?.empid;

  const [form, setForm] = useState({ leaveType: '', startDate: '', endDate: '', reason: '' });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState({ text: '', type: '' });
  const [loading, setLoading] = useState(false);

  const app = process.env.REACT_APP_SERVER_IP;

  const today = new Date().toISOString().split('T')[0];

  function validate() {
    const e = {};
    if (!form.leaveType) e.leaveType = 'Please select a leave type.';
    if (!form.startDate) e.startDate = 'Start date is required.';
    if (!form.endDate) e.endDate = 'End date is required.';
    if (form.startDate && form.endDate && form.startDate > form.endDate)
      e.endDate = 'End date must be on or after start date.';
    if (!form.reason.trim()) e.reason = 'Reason is required.';
    else if (form.reason.trim().length < 10) e.reason = 'Reason must be at least 10 characters.';
    return e;
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
    setMessage({ text: '', type: '' });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setLoading(true);
    try {
      await axios.post(`${app}/api/leaves/apply`, {
        empid, leaveType: form.leaveType, startDate: form.startDate,
        endDate: form.endDate, reason: form.reason.trim(),
      });
      setMessage({ text: '✅ Leave application submitted successfully!', type: 'success' });
      setForm({ leaveType: '', startDate: '', endDate: '', reason: '' });
    } catch (err) {
      setMessage({ text: `❌ ${err.response?.data || 'Something went wrong.'}`, type: 'error' });
    } finally {
      setLoading(false);
    }
  }

  const dayCount = form.startDate && form.endDate && form.startDate <= form.endDate
    ? Math.ceil((new Date(form.endDate) - new Date(form.startDate)) / 86400000) + 1
    : null;

  return (
    <div className="leave-page-wrapper">
      <div className="leave-card">
        <div className="leave-card-header">
          <div className="leave-icon">📋</div>
          <h2>Apply for Leave</h2>
          <p>Fill in the details below to submit your leave request</p>
        </div>

        {message.text && (
          <div className={`leave-alert ${message.type === 'success' ? 'leave-alert-success' : 'leave-alert-error'}`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="leave-form" noValidate>
          <div className="leave-form-group">
            <label>Leave Type <span className="lv-required">*</span></label>
            <select name="leaveType" value={form.leaveType} onChange={handleChange}
              className={`leave-select ${errors.leaveType ? 'input-error' : ''}`}>
              <option value="">— Select Leave Type —</option>
              {LEAVE_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            {errors.leaveType && <span className="lv-error-text">{errors.leaveType}</span>}
          </div>

          <div className="leave-dates-row">
            <div className="leave-form-group">
              <label>Start Date <span className="lv-required">*</span></label>
              <input type="date" name="startDate" value={form.startDate} min={today}
                onChange={handleChange}
                className={`leave-input ${errors.startDate ? 'input-error' : ''}`} />
              {errors.startDate && <span className="lv-error-text">{errors.startDate}</span>}
            </div>
            <div className="leave-form-group">
              <label>End Date <span className="lv-required">*</span></label>
              <input type="date" name="endDate" value={form.endDate} min={form.startDate || today}
                onChange={handleChange}
                className={`leave-input ${errors.endDate ? 'input-error' : ''}`} />
              {errors.endDate && <span className="lv-error-text">{errors.endDate}</span>}
            </div>
          </div>

          {dayCount && (
            <div className="leave-duration-badge">🗓️ Duration: {dayCount} day(s)</div>
          )}

          <div className="leave-form-group">
            <label>Reason <span className="lv-required">*</span></label>
            <textarea name="reason" value={form.reason} onChange={handleChange} rows={4}
              placeholder="Please provide a reason for your leave request..."
              className={`leave-textarea ${errors.reason ? 'input-error' : ''}`} />
            {errors.reason && <span className="lv-error-text">{errors.reason}</span>}
            <span className="lv-char-count">{form.reason.length} characters</span>
          </div>

          <button type="submit" className="leave-submit-btn" disabled={loading}>
            {loading ? <span className="lv-spinner"></span> : '📤 Submit Application'}
          </button>
        </form>
      </div>
    </div>
  );
}