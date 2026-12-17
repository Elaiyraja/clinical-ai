# API smoke test

After backend starts, open:

`http://localhost:5000/api/health`

Expected shape:

```json
{
  "ok": true,
  "service": "ClinicalCare AI API",
  "mode": "educational-prototype"
}
```

The AI endpoint is authenticated. The React app sends the Firebase ID token automatically. Do not test it with real patient information.
