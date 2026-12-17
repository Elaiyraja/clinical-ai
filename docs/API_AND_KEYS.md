# API keys and secrets

## Gemini
1. Visit https://aistudio.google.com/apikey
2. Create a key for your project.
3. Add it to `backend/.env` as `GEMINI_API_KEY=...`.
4. Never add this key to `frontend/.env`, React source, GitHub, or a screenshot.

## Firebase
- Frontend Firebase Web config belongs in `frontend/.env`. These values identify the Firebase project; they are not authorization by themselves.
- Backend service account JSON is highly privileged. Store outside this project folder and set `FIREBASE_SERVICE_ACCOUNT_PATH` to its absolute path.
- Never commit the service account JSON.
- Firebase Authentication ID tokens are sent from the frontend to the backend and verified by Firebase Admin.

## Troubleshooting
- `Missing GEMINI_API_KEY`: check backend `.env`, then restart backend.
- `FIREBASE_SERVICE_ACCOUNT_PATH...`: confirm the JSON path and restart backend.
- `auth/invalid-credential`: confirm the Email/Password provider is enabled and credentials are correct.
- `Missing VITE_FIREBASE...`: create `frontend/.env` and restart Vite.
