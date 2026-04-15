# HIPAA Security Rule Safeguards

The Security Rule (45 CFR Part 160, and Subparts A and C of Part 164) protects electronic PHI (ePHI). It defines three categories of safeguards plus organizational requirements and documentation.

Each implementation specification is either **Required** (must implement) or **Addressable** (must assess; if not implemented, document why and what alternative is in place).

## Administrative safeguards (164.308)

| Standard | Implementation specifications | R/A |
|---|---|---|
| Security Management Process (a)(1) | Risk Analysis | R |
| | Risk Management | R |
| | Sanction Policy | R |
| | Information System Activity Review | R |
| Assigned Security Responsibility (a)(2) | Designate a Security Official | R |
| Workforce Security (a)(3) | Authorization/Supervision | A |
| | Workforce Clearance | A |
| | Termination Procedures | A |
| Information Access Management (a)(4) | Isolating health-clearinghouse functions | R (if applicable) |
| | Access Authorization | A |
| | Access Establishment & Modification | A |
| Security Awareness and Training (a)(5) | Security Reminders | A |
| | Protection from Malicious Software | A |
| | Log-in Monitoring | A |
| | Password Management | A |
| Security Incident Procedures (a)(6) | Response and Reporting | R |
| Contingency Plan (a)(7) | Data Backup, Disaster Recovery, Emergency Mode Operation | R |
| | Testing and Revision | A |
| | Applications and Data Criticality Analysis | A |
| Evaluation (a)(8) | Periodic technical and non-technical evaluation | R |
| BA Contracts (b)(1) | Written contract / BAA | R |

## Physical safeguards (164.310)

| Standard | Specifications | R/A |
|---|---|---|
| Facility Access Controls (a)(1) | Contingency Operations | A |
| | Facility Security Plan | A |
| | Access Control and Validation | A |
| | Maintenance Records | A |
| Workstation Use (b) | Use policy | R |
| Workstation Security (c) | Physical safeguards | R |
| Device and Media Controls (d)(1) | Disposal | R |
| | Media Re-use | R |
| | Accountability | A |
| | Data Backup and Storage | A |

## Technical safeguards (164.312)

| Standard | Specifications | R/A |
|---|---|---|
| Access Control (a)(1) | Unique User Identification | R |
| | Emergency Access Procedure | R |
| | Automatic Logoff | A |
| | Encryption and Decryption | A |
| Audit Controls (b) | Hardware/software/procedural mechanisms | R |
| Integrity (c)(1) | Authenticate ePHI | A |
| Person or Entity Authentication (d) | Verify identity | R |
| Transmission Security (e)(1) | Integrity Controls | A |
| | Encryption | A |

Encryption at rest and in transit is "addressable" — but in 2026, *not* encrypting ePHI without a defensible alternative will be cited in any audit. Treat it as required in practice.

## Organizational requirements (164.314)

- BA contracts with required clauses (cross-link to `baa-checklist.md`).
- Group health plan amendments.

## Policies, procedures, and documentation (164.316)

- Maintain written policies and procedures.
- Maintain records of actions, activities, and assessments for **6 years** from creation or last effective date.

## Risk Analysis (164.308(a)(1)(ii)(A)) — the most-cited gap

OCR enforcement consistently finds inadequate or missing risk analyses. Required:

- Inventory all ePHI: where it lives, who handles it, how it flows.
- Identify threats and vulnerabilities to confidentiality, integrity, availability.
- Assess current controls.
- Determine likelihood and impact.
- Document the analysis and update on material change.

NIST SP 800-66 Rev. 2 (HIPAA Security Rule guidance) is the practical reference.

## Cross-walks

| HIPAA control area | SOC 2 / ISO 27001 analogues |
|---|---|
| 164.308(a)(1) Risk Analysis | CC3.1; ISO Clause 6.1.2 |
| 164.308(a)(5) Awareness | CC1.4; A.6.3 |
| 164.312(a)(1) Access Control | CC6.1, CC6.2; A.5.15, A.8.3 |
| 164.312(b) Audit Controls | CC7.2; A.8.15 |
| 164.312(e)(1) Transmission | CC6.6; A.8.20, A.8.24 |
| 164.310(d) Media Controls | CC6.5; A.7.10, A.7.14 |

Use the cross-walk to avoid duplicating evidence — one logging system, one access review, one risk register can satisfy multiple frameworks.
