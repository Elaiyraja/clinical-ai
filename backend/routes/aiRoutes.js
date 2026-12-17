import { Router } from 'express';
import { requireAuth } from '../middleware/requireAuth.js';
import { createRecordSummary } from '../services/geminiService.js';
const router = Router();

router.post('/summarize', requireAuth, async (req, res) => {
  try {
    const patient = req.body?.patient;
    if (!patient || typeof patient !== 'object') return res.status(400).json({ error: 'Patient record is required.' });
    const summary = await createRecordSummary(patient);
    res.json({ summary, disclaimer: 'AI-generated draft. Clinician verification required; not a diagnosis.' });
  } catch (error) {
    console.error('Summary error:', error.message);
    res.status(500).json({ error: error.message || 'Could not generate summary.' });
  }
});
export default router;
