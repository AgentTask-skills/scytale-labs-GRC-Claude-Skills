# AI Risk and Impact Assessment

ISO 42001 requires two related but distinct analyses:

1. **AI risk assessment** (Clause 6.1.2/6.1.3) — risks to the organization from AI systems.
2. **AI system impact assessment** (Clause 6.1.4 + 8.3) — impacts from AI systems on individuals, groups, and societies.

Both are required. They use overlapping inputs but answer different questions.

## AI risk assessment

Similar in form to ISMS risk assessment, but broadens the risk vocabulary:

| Risk category | Examples |
|---|---|
| Security | Prompt injection, data exfiltration via model, training data poisoning |
| Safety | Harmful outputs, physical-world harm from agentic systems |
| Performance | Accuracy degradation, drift, hallucination |
| Fairness | Disparate impact across demographic groups |
| Transparency | Users unaware they're interacting with AI |
| Privacy | Memorization of PII in training data, re-identification |
| Supply chain | Foundation model license changes, vendor outage |
| Regulatory | Non-compliance with EU AI Act, sector-specific rules |

## AI system impact assessment (AIA)

Focus: impacts on people and society, not the organization. Inputs include:

- **Intended purpose and domain** — what the system is for, who interacts with it.
- **Affected individuals and groups** — end-users, non-users affected by outputs, vulnerable populations.
- **Nature of impact** — eligibility, pricing, health, employment, reputation, safety.
- **Severity and reversibility** — can harms be undone?
- **Foreseeable misuse** — how could the system be used outside intended purpose?
- **Mitigations in place** — human oversight, appeal mechanisms, monitoring.

## Template AIA sections

1. **System description** — name, purpose, decisions it informs, decisions it makes autonomously.
2. **Stakeholder map** — who interacts, who is affected.
3. **Data used** — sources, sensitivity, consent/licensing basis, retention.
4. **Model description** — foundation model (if applicable), fine-tuning data, evaluation methodology.
5. **Risk and impact analysis** — populated with risks from each category above.
6. **Mitigations** — for each material risk, the control(s) applied (cross-reference Annex A).
7. **Residual risk acceptance** — by whom, when, with review date.
8. **Monitoring plan** — metrics, thresholds, escalation path.

## Sample risk: prompt injection in customer-facing assistant

| Field | Value |
|---|---|
| Risk | Adversarial prompt causes assistant to disclose internal instructions or take harmful action |
| Likelihood / impact | 4 / 3 → 12 |
| Mitigations | System prompt hardening; output filtering; privileged-action allowlist; A.6.2.8 monitoring for anomalous patterns; A.10.3 reviewing foundation-model provider guidance |
| Residual | 2 / 3 → 6 |
| Owner | Product Security Lead |

## Sample impact: hiring screening system

| Field | Value |
|---|---|
| Impact | False negative excludes qualified candidates from minority group |
| Affected individuals | Job applicants, particularly from under-represented groups |
| Severity / reversibility | High / Low (candidate typically never learns they were excluded) |
| Mitigations | Fairness evaluation at A.6.2.6; ongoing monitoring; human review for borderline cases; appeal mechanism |
| Residual impact | Medium — requires continuous monitoring |

## When to redo the assessment

- Material change in intended use
- New population affected
- New data sources or model version
- Regulatory change
- Incident or near-miss
- Minimum: annually
