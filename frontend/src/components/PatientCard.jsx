import React from 'react';
import StatusBadge from './StatusBadge.jsx';
export default function PatientCard({ patient, selected, onClick }) {
  return <button className={`patient-card ${selected ? 'selected' : ''}`} onClick={onClick}>
    <div className="patient-card-top"><strong>{patient.name || patient.id}</strong><StatusBadge status={patient.status} /></div>
    <span className="muted">{patient.category} · {patient.condition}</span>
    <small className="muted">{patient.observations?.length || 0} recorded updates</small>
  </button>;
}
