import React, { useState } from 'react';
export default function ClinicianApproval({ onApprove, busy }) {
  const [color, setColor] = useState('YELLOW');
  const [reason, setReason] = useState('');
  return <form className="approval-form" onSubmit={e => { e.preventDefault(); onApprove(color, reason); }}>
    <label>Clinician-selected workflow status
      <select value={color} onChange={e => setColor(e.target.value)}>
        <option value="GREEN">GREEN — no configured warning identified after review</option>
        <option value="YELLOW">YELLOW — review / follow-up required</option>
        <option value="RED">RED — urgent escalation workflow</option>
      </select>
    </label>
    <label>Clinical review reason (required)
      <textarea value={reason} onChange={e => setReason(e.target.value)} required minLength={5}
        placeholder="Document the clinician's reason and supporting record reference..." />
    </label>
    <button className="primary" disabled={busy || reason.trim().length < 5}>{busy ? 'Saving...' : 'Approve and save status'}</button>
    <small className="muted">Only an authorized clinician should use this control. Demo authentication is not clinician credential verification.</small>
  </form>;
}
