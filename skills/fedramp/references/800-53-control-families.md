# NIST SP 800-53 Rev. 5 Control Families

NIST SP 800-53 Rev. 5 organizes security and privacy controls into 20 families. FedRAMP baselines select controls (and enhancements) from this catalog.

| Family | Code | Theme |
|---|---|---|
| Access Control | AC | Account management, separation of duties, least privilege, remote access |
| Awareness and Training | AT | Security/privacy training, role-based training |
| Audit and Accountability | AU | Event logging, content of records, audit review/analysis/reporting |
| Assessment, Authorization, and Monitoring | CA | Control assessment, ATO process, continuous monitoring |
| Configuration Management | CM | Baseline configurations, change control, configuration settings, software inventory |
| Contingency Planning | CP | BCP, DR, alternate sites, backups, training |
| Identification and Authentication | IA | User/device identification, authenticator management, MFA |
| Incident Response | IR | Plan, training, testing, monitoring, reporting |
| Maintenance | MA | System maintenance, controlled maintenance, tools |
| Media Protection | MP | Media access, marking, storage, transport, sanitization |
| Physical and Environmental Protection | PE | Physical access, monitoring, emergency power |
| Planning | PL | Security/privacy plans, rules of behavior |
| Program Management | PM | Senior officials, capital planning, enterprise architecture, supply chain |
| Personnel Security | PS | Screening, termination, transfer, agreements |
| PII Processing and Transparency | PT | Authority, purpose specification, consent, system of records notice |
| Risk Assessment | RA | Categorization, risk assessment, vulnerability monitoring, criticality |
| System and Services Acquisition | SA | Allocation of resources, SDLC, supply chain, external system services |
| System and Communications Protection | SC | Boundary protection, transmission, cryptographic protection, isolation |
| System and Information Integrity | SI | Flaw remediation, malware, monitoring, info input validation, error handling |
| Supply Chain Risk Management | SR | Supply chain plan, provenance, inspection, tampering |

## Control naming convention

`AC-2` → Access Control family, control #2 (Account Management).

`AC-2(1)` → enhancement #1 of AC-2 (Automated System Account Management).

Each baseline (Low/Moderate/High) selects different controls and different enhancements. Moderate adds many enhancements to Low; High adds more enhancements to Moderate.

## High-frequency controls (typical first-pass focus)

| Control | Topic | Why it matters |
|---|---|---|
| AC-2 | Account management | Core access control |
| AC-3 | Access enforcement | RBAC / least privilege |
| AU-2 / AU-3 | Audit events / content | What gets logged |
| AU-6 | Audit review, analysis, reporting | What you do with logs |
| CA-7 | Continuous monitoring | The ConMon program |
| CM-3 | Configuration change control | Change management |
| CM-6 | Configuration settings | Hardening baselines |
| CM-8 | Information system component inventory | Asset inventory |
| CP-2 | Contingency plan | BCP/DR |
| IA-2 | Identification and authentication | MFA, identity proofing |
| IR-4 | Incident handling | IR process |
| RA-3 | Risk assessment | Documented risk analysis |
| RA-5 | Vulnerability monitoring and scanning | Scan cadence (weekly internal, monthly external) |
| SC-7 | Boundary protection | Network segmentation, firewalls |
| SC-13 | Cryptographic protection | FIPS-validated crypto required for FedRAMP |
| SI-2 | Flaw remediation | Patch SLAs |
| SI-4 | System monitoring | Detection capability |

## FIPS validation

FedRAMP requires FIPS 140-2 (or 140-3) validated cryptographic modules for protection of CUI and authentication. This is a recurring stumbling block — many open-source crypto libraries are not validated. Use cloud provider validated modules (AWS KMS, Azure Key Vault, GCP Cloud KMS) where possible.

## Inheritance

Many controls can be partially or fully inherited from a FedRAMP-authorized cloud provider. Examples:

- PE-* (Physical) → fully inherited from IaaS provider's data center controls.
- SC-7 (Boundary protection) → partially inherited; CSP responsible for application-layer boundary.
- SI-4 (System monitoring) → partially inherited; CSP responsible for application-layer monitoring.

Document inheritance precisely in the SSP (`ssp-outline.md`) — auditors and the JAB review inheritance claims carefully.

## Privacy controls

PT family is required when the system handles PII. Combine with NIST SP 800-37 (RMF) and NIST SP 800-53 Appendix C (privacy control discussion).

## Authoritative source

NIST SP 800-53 Rev. 5 — *Security and Privacy Controls for Information Systems and Organizations.* Free PDF from NIST. The OSCAL machine-readable version is the basis for FedRAMP's Rev. 5 transition tooling.
