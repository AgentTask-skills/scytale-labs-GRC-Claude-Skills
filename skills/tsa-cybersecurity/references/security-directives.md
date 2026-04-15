# TSA Cybersecurity Security Directives

After the Colonial Pipeline ransomware incident (May 2021), TSA issued a series of mandatory Security Directives (SDs) to designated transportation owners and operators. SDs are revised periodically; always check for the current revision letter.

## Pipeline

- **SD Pipeline-2021-01** — Initial directive: requires designated owners/operators to:
  - Report cybersecurity incidents to CISA
  - Designate a Cybersecurity Coordinator available 24/7
  - Conduct a cybersecurity vulnerability assessment and report results to TSA
- **SD Pipeline-2021-02 (and revisions)** — Performance-based directive establishing the four cybersecurity measures and the requirement for a Cybersecurity Implementation Plan (CIP) and Cybersecurity Assessment Plan (CAP), reviewed and updated annually.

## Rail

- **SD-1580-2022-01 / SD-1582-2022-01** — Apply to TSA-designated freight and passenger rail owners/operators. Mirror the pipeline structure: 24/7 Cybersecurity Coordinator; incident reporting; vulnerability assessment; CIP and CAP based on the four measures.

## Aviation

- **SD-1542-2022 / SD-1544-22 / SD-1580-21-01** — Apply to designated airports and aircraft operators. Similar structure with aviation-specific implementation considerations (IT systems supporting passenger/cargo operations; some baggage handling and access control systems).

## Common requirements across SDs

| Requirement | Detail |
|---|---|
| Cybersecurity Coordinator | Designated, 24/7 reachable, primary TSA / CISA point of contact |
| Incident reporting to CISA | Per SD timeline (commonly within 24 hours of identifying a Cybersecurity Incident) |
| Cybersecurity Implementation Plan (CIP) | Documents how the four cybersecurity measures are met for Critical Cyber Systems |
| Cybersecurity Assessment Plan (CAP) | Documents how the CIP is annually assessed for effectiveness |
| Annual assessment | Conducted per CAP; results used to update CIP |
| Cooperation with TSA inspections | Provide access, documentation, personnel for compliance verification |

## Critical Cyber Systems

A subset of systems within the operator's environment that, if compromised, could result in operational disruption or unsafe conditions. SDs require focused application of the four measures to Critical Cyber Systems and reasonable safeguards across the broader environment.

## Cybersecurity Implementation Plan (CIP) — typical structure

1. Scope and asset inventory of Critical Cyber Systems
2. Network architecture overview with segmentation boundaries
3. Implementation of each of the four cybersecurity measures (cross-link to detailed procedures)
4. Roles and responsibilities (Cybersecurity Coordinator + supporting roles)
5. Incident response and reporting procedures with CISA contact info
6. Configuration management
7. Security awareness and training
8. Continuous monitoring details
9. Vulnerability and patch management cadence
10. Annual review and update history

## Cybersecurity Assessment Plan (CAP) — typical structure

1. Scope of assessment (which Critical Cyber Systems, what time period)
2. Methodology (independent assessment, internal team requirements)
3. Test procedures per CIP control
4. Reporting format
5. Findings and remediation tracking
6. Schedule

## Reporting cybersecurity incidents

Definition of "Cybersecurity Incident" follows the SD's terms (broadly: any actual or imminent jeopardy to the system's confidentiality, integrity, or availability that could disrupt operations). Examples:

- Unauthorised access to a Critical Cyber System
- Ransomware affecting OT or IT
- DDoS affecting passenger/freight scheduling or flight operations
- Detected exfiltration

Reporting goes to CISA (which shares with TSA). Maintain a 24/7 reporting capability and a tested escalation runbook.

## Mapping to other frameworks

| TSA requirement | Useful reference |
|---|---|
| Network segmentation | NIST SP 800-82 Rev. 3; ISA/IEC 62443-3-3 |
| Access control | NIST CSF PR.AA; SP 800-53 AC family |
| Continuous monitoring | NIST CSF DE.CM; SP 800-137 |
| Patch management | NIST CSF PR.PS; SP 800-40 Rev. 4 |
| Incident response | NIST CSF RS; SP 800-61 Rev. 2 |
| OT-specific | NIST SP 800-82 Rev. 3; ISA/IEC 62443 series; CISA ICS guidance |

Maintain cross-walk in your CIP to demonstrate coverage and avoid duplicate documentation.
