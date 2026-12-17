# Clinical workflow and traffic-light governance

## Meaning in this prototype
- GREEN: clinician selected this workflow label after review; it does not mean the patient is disease-free or guaranteed safe.
- YELLOW: clinician selected follow-up/review workflow.
- RED: clinician selected urgent escalation workflow; the application must not delay contacting local emergency services where appropriate.
- PENDING: no clinician-approved label exists.

## Approval process
1. Records are captured with date, type, value, and source context.
2. Previous and current entries are displayed chronologically.
3. Gemini may create a draft summary from supplied text.
4. A qualified clinician independently reviews source records and applicable institutional protocol.
5. The clinician chooses the workflow label and enters a reason.
6. The system stores the label, reason, authenticated user UID, and timestamp.
7. Any change should be auditable in a production implementation.

## What the prototype intentionally does not do
- No automated cancer staging.
- No automatic fracture-healing classification.
- No generic cross-disease severity score.
- No AI-generated diagnosis, treatment, triage, or emergency clearance.
- No clinical thresholds supplied as if they were universal.

## Disease modules
Each category needs its own approved data schema, measurement units, reference ranges, validated criteria, intended-use statement, clinician workflow, and testing. The shared record UI is only a generic container. A clinician and institution must define and validate the domain-specific protocol before it can be used operationally.
