# Certification Audit Evidence Checklist

ISO 27001 certification is a two-stage audit by an accredited certification body, followed by annual surveillance audits and recertification every 3 years.

## Stage 1 — Documentation review

Auditor verifies the ISMS is documented and internally consistent. Evidence to have ready:

- **Scope statement** (ISMS scope document)
- **Information security policy** approved by top management
- **Risk assessment methodology and criteria**
- **Risk register** with treatment decisions
- **Statement of Applicability (SoA)** covering all 93 Annex A controls
- **Risk treatment plan**
- **Internal audit program and results** (Clause 9.2)
- **Management review records** (Clause 9.3)
- **Objectives with measurable targets** (Clause 6.2)
- **List of documented information** required by Clause 7.5

Stage 1 is typically 1–2 days on-site or remote. Auditor issues findings; major nonconformities must be closed before Stage 2 begins.

## Stage 2 — Implementation audit

Auditor tests whether the ISMS is actually operating. Evidence by Annex A area:

| Area | Example evidence |
|---|---|
| A.5.1 policies | Policy versions, approval dates, distribution records |
| A.5.10 acceptable use | Signed acknowledgments from in-scope employees |
| A.5.24 incident planning | IR plan + a real incident ticket walked through end-to-end |
| A.5.35 independent review | Internal audit report covering Annex A |
| A.6.3 awareness training | Training platform completion records |
| A.7.4 physical monitoring | Badge access logs or cloud provider attestation (carve-out) |
| A.8.2 privileged access | IdP privileged group membership list + quarterly review |
| A.8.8 vulnerability management | Scanner output + remediation ticket aging report |
| A.8.13 backup | Backup job success logs + restore test record |
| A.8.15 logging | Log retention policy + sample log extract |
| A.8.25 secure SDLC | Code review policy + PR sample showing approval |
| A.8.32 change management | Change ticket sample with approval and test evidence |

## Surveillance audits

Typically performed at months 12 and 24 after initial certification. Shorter than the initial audit. Auditor re-checks a subset of controls and anything from the last audit's findings.

## Recertification

Year 3. Effectively a repeat Stage 2 covering the full SoA.

## Common Stage 2 findings

- Risk register exists but is stale (last updated >12 months ago).
- Policies reference deprecated tools or procedures.
- Evidence exists but isn't time-stamped or attributable.
- Internal audits were scheduled but not performed.
- Management review lacks specific decisions or action items.

Address these proactively — they're the low-hanging nonconformities every certification body cites.
