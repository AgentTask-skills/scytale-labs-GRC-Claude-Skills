# System Security Plan (SSP) Outline

The SSP is the central document of a FedRAMP package. It describes the system, the security controls, and how each control is implemented. FedRAMP provides templates per baseline (Low, Moderate, High, LI-SaaS).

## High-level outline

1. **Information System Name and Title**
2. **Information System Categorization**
   - FIPS 199 categorization
   - Information types per NIST SP 800-60
3. **Information System Owner**
4. **Authorizing Official**
5. **Other Designated Contacts** — ISSO, ISSM, technical POCs
6. **Assignment of Security Responsibility**
7. **Information System Operational Status**
8. **Information System Type** — IaaS / PaaS / SaaS
9. **General System Description**
   - System function and purpose
   - Information system components and boundaries
   - Types of users (internal, external, privileged, non-privileged)
10. **System Environment**
    - Architecture diagrams (logical, network, dataflow)
    - Hardware/software inventory
    - Network topology
    - Ports, protocols, services (PPS) baseline
11. **System Interconnections**
    - Each external connection with ICA / MOU / SLA references
12. **Laws, Regulations, Standards, and Guidance**
13. **Minimum Security Controls** — control implementation per the appropriate baseline
    - Per control: implementation status, control origination (CSP, customer, shared, inherited), responsible role, implementation description, parameter values
14. **Acronyms / Attachments**

## Required attachments

| Attachment | Purpose |
|---|---|
| Information Security Policies and Procedures | Per family or consolidated |
| User Guide | How customers operate the system securely |
| Digital Identity Worksheet | NIST SP 800-63 IAL/AAL/FAL determination |
| Privacy Threshold Analysis (PTA) / Privacy Impact Assessment (PIA) | If PII processed |
| Rules of Behavior | For internal and external users |
| Information System Contingency Plan (ISCP) + test report | CP family |
| Configuration Management Plan | CM family |
| Incident Response Plan + test report | IR family |
| Continuous Monitoring Plan | CA-7 |
| Plan of Action and Milestones (POAM) | Open findings |
| Inventory Workbook | CM-8 |
| FIPS 199 Categorization Worksheet | RA-2 |
| Control Implementation Summary (CIS) | Cross-reference of who is responsible for what |
| Customer Responsibility Matrix (CRM) | What customer must do for shared/customer-responsible controls |

## OSCAL

FedRAMP is moving to OSCAL (Open Security Controls Assessment Language) for machine-readable submissions. OSCAL formats supported include SSP, SAP, SAR, POAM. Initial submissions in OSCAL are accepted in parallel with traditional templates; full transition is in progress.

## Common SSP pitfalls

- **Generic control descriptions.** Auditors want concrete: which technology, which configuration, which monitored evidence — not "RBAC is used for access control."
- **Inheritance overclaiming.** Claiming inheritance for a control the cloud provider doesn't actually provide.
- **Stale diagrams.** Network diagrams that don't match current architecture.
- **Inconsistent parameter values.** SP 800-53 controls have organisation-defined parameters (frequencies, thresholds); these must be consistent across the SSP, ISCP, and ConMon plan.
- **Customer Responsibility Matrix gaps.** Each customer-responsible control needs a clear, actionable responsibility statement.

## Maintenance

The SSP is a living document. Update for:

- Significant change (new component, new region, new connection) — file a Significant Change Request
- Major control implementation changes
- Architectural changes
- Personnel changes (system owner, ISSO)
- Annual review at minimum

Failure to keep the SSP current is a top ConMon finding and can lead to ATO suspension.
