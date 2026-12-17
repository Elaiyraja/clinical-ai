import { auth } from '../firebase/config';
const API_BASE = import.meta.env.VITE_API_BASE_URL || (import.meta.env.DEV ? 'http://localhost:5000' : '');

export async function summarizeRecords(patient) {
  const user = auth?.currentUser;
  if (!user) throw new Error('Please sign in first.');
  const token = await user.getIdToken();
  const response = await fetch(`${API_BASE}/api/ai/summarize`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({
      patient: {
        id: patient.id,
        category: patient.category,
        condition: patient.condition,
        observations: patient.observations || []
      }
    })
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Summary request failed');
  return data.summary;
}
