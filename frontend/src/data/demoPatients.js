// Entirely fictional records for a classroom demonstration.
export const demoPatients = [
  {
    id: 'DEMO-1001', name: 'Alex Morgan', age: 42, category: 'fracture',
    condition: 'Lower-leg fracture recovery', createdAt: '2026-12-01',
    summary: 'Fictional example. Mobility assessment and follow-up notes are for UI testing only.',
    observations: [
      { date: '2026-12-01', type: 'mobility', value: 'Needs walking support', note: 'Synthetic baseline note.' },
      { date: '2026-12-15', type: 'mobility', value: 'Walks short distance with support', note: 'Synthetic follow-up note.' }
    ],
    status: { color: 'YELLOW', reason: 'Demo status selected for workflow demonstration; requires clinician review.', approvedBy: 'DEMO-CLINICIAN', approvedAt: '2026-12-15T10:00:00.000Z' }
  },
  {
    id: 'DEMO-1002', name: 'Jamie Lee', age: 58, category: 'heart',
    condition: 'Cardiac follow-up (demo)', createdAt: '2026-11-20',
    summary: 'Fictional example. No real clinical measurements are included.',
    observations: [
      { date: '2026-11-20', type: 'clinician_note', value: 'Baseline review documented', note: 'Synthetic note.' },
      { date: '2026-12-10', type: 'clinician_note', value: 'Follow-up review documented', note: 'Synthetic note.' }
    ],
    status: { color: 'GREEN', reason: 'Demo-only status; not a statement of medical safety.', approvedBy: 'DEMO-CLINICIAN', approvedAt: '2026-12-10T10:00:00.000Z' }
  },
  {
    id: 'DEMO-1003', name: 'Taylor Kim', age: 35, category: 'liver',
    condition: 'Liver follow-up (demo)', createdAt: '2026-12-03',
    summary: 'Fictional example for record history and report summary UI.',
    observations: [
      { date: '2026-12-03', type: 'report', value: 'Synthetic baseline report received', note: 'No real lab values.' },
      { date: '2026-12-16', type: 'report', value: 'Synthetic follow-up report received', note: 'No real lab values.' }
    ],
    status: { color: 'YELLOW', reason: 'Demo-only status awaiting a clinician review.', approvedBy: 'DEMO-CLINICIAN', approvedAt: '2026-12-16T10:00:00.000Z' }
  }
];
