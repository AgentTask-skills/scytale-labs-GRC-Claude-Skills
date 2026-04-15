# Example: AIMS for a GenAI-enabled SaaS

**Prompt:**

> We're an ISO 27001-certified SaaS adding a GenAI assistant. Customers ask about ISO 42001. What's the minimum we need to do to run an AIMS alongside our ISMS?

**What Claude should do with the `iso-42001` skill loaded:**

1. Recommend the integrated management system pattern (one manual, two scopes).
2. List the AI-specific artifacts that have no ISMS analogue: AI policy (A.2.2), AI impact assessment (A.5.2), model card / system documentation (A.8.2), data provenance records (A.7.5).
3. Pull in `references/ai-risk-assessment.md` to draft risk categories specific to GenAI (prompt injection, hallucination, data exfiltration, over-reliance).
4. Identify which Annex A controls can reuse existing ISMS evidence (vendor management, access control, change management) and which need new evidence (model validation, production AI monitoring, disclosure to end-users).
5. Propose a management review cadence that integrates AI topics with existing ISMS reviews.
6. Flag EU AI Act applicability as a separate legal-counsel question, not a 42001-internal decision.
