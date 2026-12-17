import {
  collection, doc, addDoc, setDoc, updateDoc, onSnapshot, query, orderBy,
  serverTimestamp, getDocs
} from 'firebase/firestore';
import { db } from '../firebase/config';

function requireDb() {
  if (!db) throw new Error('Firebase is not configured. Add frontend/.env values and restart Vite.');
}

export function subscribePatients(callback, onError) {
  requireDb();
  const patientsRef = collection(db, 'patients');
  const q = query(patientsRef, orderBy('updatedAt', 'desc'));
  return onSnapshot(q, snap => callback(snap.docs.map(d => ({ id: d.id, ...d.data() }))), onError);
}
export function subscribePatient(patientId, callback, onError) {
  requireDb();
  return onSnapshot(doc(db, 'patients', patientId), snap => {
    callback(snap.exists() ? { id: snap.id, ...snap.data() } : null);
  }, onError);
}
export async function createPatient(patient) {
  requireDb();
  const ref = doc(db, 'patients', patient.id);
  await setDoc(ref, { ...patient, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
}
export async function addObservation(patientId, observation) {
  requireDb();
  const ref = doc(db, 'patients', patientId);
  const { getDoc } = await import('firebase/firestore');
  const snap = await getDoc(ref);
  if (!snap.exists()) throw new Error('Patient not found');
  const current = snap.data();
  await updateDoc(ref, {
    observations: [...(current.observations || []), { ...observation, recordedAt: new Date().toISOString() }],
    updatedAt: serverTimestamp()
  });
}
export async function approveStatus(patientId, color, reason, user) {
  requireDb();
  if (!['GREEN', 'YELLOW', 'RED'].includes(color)) throw new Error('Invalid status');
  if (!reason.trim()) throw new Error('A clinician reason is required');
  const ref = doc(db, 'patients', patientId);
  await updateDoc(ref, {
    status: { color, reason: reason.trim(), approvedBy: user.uid, approvedAt: new Date().toISOString() },
    updatedAt: serverTimestamp()
  });
}
export async function seedDemoPatients(demoPatients) {
  requireDb();
  const patientsRef = collection(db, 'patients');
  const existing = await getDocs(patientsRef);
  const existingIds = new Set(existing.docs.map(d => d.id));
  for (const patient of demoPatients) {
    if (!existingIds.has(patient.id)) {
      await setDoc(doc(db, 'patients', patient.id), { ...patient, updatedAt: serverTimestamp() });
    }
  }
}
