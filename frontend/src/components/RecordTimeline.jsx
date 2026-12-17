import React from 'react';
export default function RecordTimeline({ observations = [] }) {
  if (!observations.length) return <p className="muted">No records added yet.</p>;
  return <div className="timeline">{[...observations].sort((a,b) => String(a.date).localeCompare(String(b.date))).map((item, i) =>
    <div className="timeline-item" key={`${item.date}-${i}`}><span className="timeline-dot" />
      <div><strong>{item.date || 'Date not supplied'} · {item.type}</strong><p>{item.value}</p>
      {item.note && <small className="muted">{item.note}</small>}</div>
    </div>)}</div>;
}
