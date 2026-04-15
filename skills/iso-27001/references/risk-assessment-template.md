# ISMS Risk Assessment & Treatment

Clause 6.1.2 requires a documented risk assessment process that produces consistent, comparable, and valid results. This is the heart of ISO 27001 — every Annex A inclusion should trace back to a risk in the register.

## Method (one common approach)

1. **Establish the context** — reference the ISMS scope, legal/regulatory requirements, and stakeholder expectations.
2. **Identify risks** — for each information asset or asset category, identify threats and vulnerabilities that could lead to loss of confidentiality, integrity, or availability.
3. **Analyze risks** — estimate likelihood and impact on a consistent scale (e.g., 1–5 each).
4. **Evaluate risks** — compute inherent risk (likelihood × impact) and compare against risk acceptance criteria.
5. **Treat risks** — choose one of four options per risk:
   - **Modify** (implement controls to reduce risk)
   - **Retain** (accept the risk within appetite)
   - **Avoid** (discontinue the activity)
   - **Share** (transfer via insurance or contractual terms)
6. **Document residual risk** after treatment and obtain risk owner acceptance.

## Minimum risk register columns

| Field | Notes |
|---|---|
| Risk ID | Stable identifier (e.g., R-001) |
| Asset / process | What's at risk |
| Threat | What could go wrong |
| Vulnerability | Why it could go wrong |
| Likelihood (inherent) | Before controls |
| Impact (inherent) | Before controls |
| Inherent risk score | Derived |
| Treatment decision | Modify / Retain / Avoid / Share |
| Controls applied | Annex A references |
| Likelihood (residual) | After controls |
| Impact (residual) | After controls |
| Residual risk score | Derived |
| Risk owner | Accountable person |
| Review date | Next review |

## Example risk entry

| Field | Value |
|---|---|
| Risk ID | R-014 |
| Asset | Customer data stored in primary Postgres cluster |
| Threat | Compromised admin credential |
| Vulnerability | Shared admin accounts, no MFA for break-glass |
| Inherent likelihood / impact | 4 / 5 → 20 |
| Treatment | Modify |
| Controls applied | A.5.16, A.5.17, A.8.2, A.8.5, A.8.15 |
| Residual likelihood / impact | 2 / 5 → 10 |
| Risk owner | Head of Platform Engineering |
| Review date | Quarterly |

## Treatment plan

A risk treatment plan (required by Clause 6.1.3) documents:

- Which controls will be implemented
- By whom, by when
- How effectiveness will be measured
- Management approval

## Connecting risk register to SoA

Each Annex A control in the SoA should be traceable to at least one risk or regulatory requirement it addresses. Auditors test this traceability in Stage 1 (documentation) and Stage 2 (implementation).

## Common mistakes

- **Copying a generic risk register from the internet.** Auditors can tell. Risks must reflect your actual assets, threats, and context.
- **Using qualitative scales inconsistently.** Agree on definitions (e.g., "Impact 5 = regulatory action and/or >€1M loss") and apply them uniformly.
- **Treating the register as a one-time artifact.** Clause 8.2 requires the risk assessment to be performed at planned intervals and when significant changes occur.
