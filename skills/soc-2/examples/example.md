# Example: SOC 2 Type 2 gap assessment

**Prompt:**

> We're a 40-person B2B SaaS targeting mid-market. Enterprise buyers keep asking for SOC 2 Type 2. Walk me through a gap assessment and tell me what we should fix before starting our observation period.

**What Claude should do with the `soc-2` skill loaded:**

1. Ask clarifying questions up front:
   - Which TSC categories? (Security mandatory; Availability/Confidentiality likely given B2B SaaS)
   - Any prior Type 1? If not, consider one first.
   - Cloud stack, CI/CD, IdP, HRIS?
2. Frame the gap assessment around the Common Criteria (CC1–CC9), plus any optional categories.
3. For each CC series, surface the 3–5 highest-probability gaps for a 40-person SaaS (e.g., missing access reviews, unapproved prod changes, no DR test on record).
4. Prioritize fixes by blast radius, not alphabetically: access controls → change management → monitoring → BCP.
5. Recommend an observation start date *after* high-priority gaps are remediated and stable for ≥30 days.
6. Flag when outside counsel or the auditor should be looped in (e.g., carve-out decisions for sub-service organizations).
