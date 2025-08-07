// OfflineAuditForm.jsx
import React, { useState } from 'react';
import { saveEntry } from '../utils/db';

const OfflineAuditForm = ({ onSaved, primaryTimeZone }) => {
  const [form, setForm] = useState({ area: '', auditor: '', notes: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const getTimeZoneInfo = () => {
    const globalTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const createdAt = new Date();

    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: primaryTimeZone,
      hour12: false,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });

    const formattedPrimary = formatter.format(createdAt);
    const [month, day, yearAndTime] = formattedPrimary.split('/');
    const [year, time] = yearAndTime.split(', ');
    const primaryFormattedDate = `${year}-${month}-${day} ${time}`; // YYYY-MM-DD HH:MM:SS

    return {
      globalTimeZone,
      createdAt: createdAt.toISOString(),
      primaryTimeZone: primaryFormattedDate,
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const timeInfo = getTimeZoneInfo();

    const newEntry = {
      ...form,
      ...timeInfo,
      synced: false,
    };

    await saveEntry(newEntry);
    setForm({ area: '', auditor: '', notes: '' });
    setStatus('Saved locally. Will sync when online.');

    if (onSaved) onSaved();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Offline Audit Entry</h3>
      <input
        name="area"
        placeholder="Audit Area"
        value={form.area}
        onChange={handleChange}
        required
      />
      <input
        name="auditor"
        placeholder="Auditor Name"
        value={form.auditor}
        onChange={handleChange}
        required
      />
      <textarea
        name="notes"
        placeholder="Audit Notes"
        value={form.notes}
        onChange={handleChange}
      />
      <button type="submit">Save Audit</button>
      <p>{status}</p>
    </form>
  );
};

export default OfflineAuditForm;
