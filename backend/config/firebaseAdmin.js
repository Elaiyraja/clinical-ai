import admin from 'firebase-admin';
import fs from 'node:fs';

let adminAuth = null;
let adminDb = null;

if (!admin.apps.length) {
  const servicePath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH;
  if (servicePath && fs.existsSync(servicePath)) {
    const serviceAccount = JSON.parse(fs.readFileSync(servicePath, 'utf8'));
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
      projectId: process.env.FIREBASE_PROJECT_ID
    });
  } else {
    console.warn('Firebase Admin is not configured. Protected API routes will require configuration.');
  }
}

if (admin.apps.length) {
  adminAuth = admin.auth();
  adminDb = admin.firestore();
}

export { adminAuth, adminDb };
