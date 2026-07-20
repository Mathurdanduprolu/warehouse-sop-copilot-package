# Five-minute demo script

1. **0:00–0:40 — Problem:** warehouse staff lose time locating the exact procedure and escalation path. State clearly that NCDC and the corpus are synthetic.
2. **0:40–1:20 — Architecture:** show Cognito → API Gateway → Lambda → Bedrock Knowledge Base → S3/S3 Vectors, with private CloudFront hosting.
3. **1:20–2:40 — Grounding:** ask about a damaged inbound pallet. Expand SOP-006 evidence and point out the safe source label, excerpt, grounded state, and latency.
4. **2:40–3:30 — Workflow:** ask a follow-up about quality hold, then reset. Select Outbound and ask what happens when a pick face is empty to demonstrate filtering and limits.
5. **3:30–4:15 — Safety:** ask about an active leak and show stop-work guidance. Ask for tomorrow's weather and show abstention.
6. **4:15–5:00 — Engineering:** show tests, the 62-case evaluation runner, structured privacy-safe observability, cost controls, tags, and guarded teardown. The 2026-07-19 live run measured 96.8% citation coverage, 96.8% expected-SOP hit rate, 93.5% abstention accuracy, and 0% service errors.
