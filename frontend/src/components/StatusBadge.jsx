import React from 'react';
const styles = { GREEN: 'green', YELLOW: 'yellow', RED: 'red', PENDING: 'pending' };
export default function StatusBadge({ status }) {
  const value = status?.color || 'PENDING';
  return <span className={`status-badge ${styles[value] || 'pending'}`}><i />{value}</span>;
}
