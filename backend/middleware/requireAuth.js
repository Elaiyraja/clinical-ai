import { adminAuth } from '../config/firebaseAdmin.js';

export async function requireAuth(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    if (!header.startsWith('Bearer ')) return res.status(401).json({ error: 'Missing Firebase ID token.' });
    const token = header.slice(7);

    if (adminAuth) {
      req.user = await adminAuth.verifyIdToken(token);
      return next();
    }

    const apiKey = process.env.FIREBASE_API_KEY;
    if (!apiKey) return res.status(503).json({ error: 'Firebase authentication is not configured on the backend.' });

    const response = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(apiKey)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken: token })
    });
    const data = await response.json();
    if (!response.ok || !data.users?.length) return res.status(401).json({ error: 'Invalid or expired authentication token.' });

    req.user = { uid: data.users[0].localId, email: data.users[0].email };
    return next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired authentication token.' });
  }
}
