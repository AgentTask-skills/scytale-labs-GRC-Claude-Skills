# CSF 2.0 Functions and Categories

## The six Functions

| Function | Code | Purpose |
|---|---|---|
| **Govern** | GV | Establish, communicate, and monitor the cybersecurity risk management strategy, expectations, and policy. |
| **Identify** | ID | Understand current cybersecurity risks to assets and capabilities. |
| **Protect** | PR | Use safeguards to prevent or reduce cybersecurity risks. |
| **Detect** | DE | Find and analyze possible cybersecurity attacks and compromises. |
| **Respond** | RS | Take action regarding a detected cybersecurity incident. |
| **Recover** | RC | Restore assets and operations affected by a cybersecurity incident. |

Govern is the connective tissue. Identify, Protect, Detect, Respond, Recover are the operational core (often diagrammed as a cycle around Govern at the centre).

## Categories per Function

### Govern (GV)
- GV.OC — Organizational Context
- GV.RM — Risk Management Strategy
- GV.RR — Roles, Responsibilities, and Authorities
- GV.PO — Policy
- GV.OV — Oversight
- GV.SC — Cybersecurity Supply Chain Risk Management

### Identify (ID)
- ID.AM — Asset Management
- ID.RA — Risk Assessment
- ID.IM — Improvement

### Protect (PR)
- PR.AA — Identity Management, Authentication, and Access Control
- PR.AT — Awareness and Training
- PR.DS — Data Security
- PR.PS — Platform Security
- PR.IR — Technology Infrastructure Resilience

### Detect (DE)
- DE.CM — Continuous Monitoring
- DE.AE — Adverse Event Analysis

### Respond (RS)
- RS.MA — Incident Management
- RS.AN — Incident Analysis
- RS.CO — Incident Response Reporting and Communication
- RS.MI — Incident Mitigation

### Recover (RC)
- RC.RP — Incident Recovery Plan Execution
- RC.CO — Incident Recovery Communication

## Subcategories — example

Categories decompose into Subcategories with action-oriented outcomes. Examples (illustrative):

- `GV.OC-01` — The organizational mission is understood and informs cybersecurity risk management.
- `GV.SC-04` — Suppliers are known and prioritized by criticality.
- `ID.AM-01` — Inventories of hardware managed by the organization are maintained.
- `PR.AA-01` — Identities and credentials for authorized users, services, and hardware are managed by the organization.
- `DE.CM-09` — Computing hardware and software, runtime environments, and their data are monitored to find potentially adverse events.
- `RS.MA-01` — The incident response plan is executed in coordination with relevant third parties once an incident is declared.
- `RC.RP-01` — The recovery portion of the incident response plan is executed once initiated from the incident response process.

(Refer to NIST CSWP 29 / official online reference for the full Subcategory list with current text.)

## Informative references

CSF Subcategories map to controls in:
- NIST SP 800-53 Rev. 5 (federal control catalog)
- ISO/IEC 27001:2022 Annex A
- ISO/IEC 27002:2022
- CIS Critical Security Controls v8
- NIST SP 800-171 (CUI)
- COBIT 2019
- Sector overlays (HPH, ICS, etc.)

NIST publishes the official mappings; use them to avoid re-inventing cross-walks.

## Common usage patterns

| Use | How to apply CSF |
|---|---|
| Board reporting | Report on the six Functions; map metrics to specific Categories |
| Vendor questionnaire | Ask vendors to demonstrate coverage by Function and Category |
| Roadmap | Build Current and Target Profiles; gap-close in priority order |
| Insurance | Many cyber-insurance carriers ask for CSF maturity per Function |
| Regulator engagement | CISA and many sector regulators request CSF mappings even when not strictly required |
