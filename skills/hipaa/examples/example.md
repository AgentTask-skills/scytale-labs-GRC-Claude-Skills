# Example: Suspected breach assessment

**Prompt:**

> An engineer pushed a debug log to a public-by-default monitoring tool. The log included email addresses and procedure codes for ~3,200 patients. Was this a breach?

**What Claude should do with the `hipaa` skill loaded:**

1. Confirm: emails + procedure codes = PHI under the 18-identifier rule (164.514).
2. Walk the breach decision tree from `references/breach-notification.md`:
   - Was the data unsecured? Logs were plaintext → yes, unsecured.
   - Does an exception apply? No — disclosure was external, recipients unauthorized.
   - Run the four-factor risk assessment.
3. Likely conclusion: presume breach; cannot rebut to "low probability of compromise" because the data was external-readable for a measurable window.
4. Notification obligations:
   - Affected individuals within 60 days of discovery (164.404)
   - HHS within 60 days of discovery (≥500 affected; this is 3,200) (164.408)
   - Prominent media in affected state(s) if ≥500 in a single state/jurisdiction (164.406)
5. Operational checklist: contain immediately, capture access logs from the monitoring tool to estimate exposure, document the 4-factor analysis, prepare notification template, brief leadership and counsel, log in incident register tied to Security Rule risk analysis update.
6. If a BA was involved, reference `references/baa-checklist.md` for who must notify whom and on what timeline.
