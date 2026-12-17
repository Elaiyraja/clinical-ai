# Firebase setup notes

1. Create Firebase project.
2. Enable Email/Password Authentication.
3. Create Firestore database.
4. Publish `firestore.rules` for synthetic classroom testing only.
5. Add a web app and copy config values to `frontend/.env`.
6. Create a service account private key and store outside this repository.
7. Put its absolute file path in `backend/.env`.

Do not deploy the demo Firestore rules for real health information. Before a real deployment, implement verified clinician roles using custom claims, tenant isolation, least privilege, immutable audit logs, retention controls, and security testing.
