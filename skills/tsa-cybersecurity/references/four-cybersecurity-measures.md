# The Four Cybersecurity Measures

TSA Security Directives organise required protections into four measures, applied to Critical Cyber Systems and (with reasonable safeguards) to the broader environment.

## 1. Network segmentation policies and controls

**Objective:** Ensure that operational technology (OT) systems can continue to operate safely if information technology (IT) systems are compromised, and vice versa. Limit lateral movement.

**Typical implementation:**

- Documented zones and conduits aligned to ISA/IEC 62443-3-2 (e.g., Enterprise IT zone, DMZ, OT operations zone, OT control zone, Safety-Instrumented Systems zone).
- Industrial DMZ between IT and OT with strictly controlled jump hosts and protocol gateways.
- No direct OT-to-Internet connectivity; outbound proxied through DMZ where required.
- Firewalls / data diodes between zones; default deny inbound.
- Documented dataflow inventory between zones with business justification.
- Periodic segmentation testing (commonly annually; for high-risk environments, more frequently).

**Evidence:**

- Network architecture diagrams identifying zones and conduits
- Firewall rule sets reviewed quarterly
- Segmentation test reports
- Change management records for any new cross-zone flow

## 2. Access control measures

**Objective:** Secure and prevent unauthorised access to Critical Cyber Systems.

**Typical implementation:**

- Multifactor authentication for remote access to OT and any Critical Cyber System.
- Phishing-resistant MFA preferred (FIDO2 / smartcards).
- Privileged Access Management (PAM) for administrative access — credential vaulting, just-in-time elevation, session recording.
- Strong authentication for engineering workstations.
- Least privilege; periodic access reviews; documented joiner/mover/leaver process.
- No shared accounts in OT where feasible; where unavoidable, compensating controls (locked rooms, video, dual-control).

**Evidence:**

- IdP / PAM configuration exports
- Access review records (quarterly)
- Privileged access logs
- Vendor / third-party remote access logs

## 3. Continuous monitoring and detection

**Objective:** Detect cybersecurity threats and correct anomalies that affect Critical Cyber Systems.

**Typical implementation:**

- IT and OT visibility (passive monitoring of OT to avoid disruption; deep packet inspection where safe).
- 24/7 SOC or contracted equivalent with OT-aware playbooks.
- SIEM with correlation rules tuned for IT and OT signatures.
- Endpoint detection and response (EDR) on IT endpoints; OT-appropriate equivalents (e.g., Claroty, Dragos, Nozomi) for OT.
- Threat intel integration — sector ISACs (E-ISAC, Auto-ISAC for components, etc.), CISA, vendor advisories.
- Documented detection use cases tied to threat scenarios; tested regularly via tabletop or purple-team exercises.

**Evidence:**

- SOC runbooks
- Detection rule catalog with last-tested timestamps
- Incident tickets with timeline metrics
- Threat intel subscriptions and integration evidence

## 4. Patch management / risk-based vulnerability management

**Objective:** Reduce the risk of exploitation of unpatched systems.

**Typical implementation:**

- Vulnerability scanning (authenticated where safe) on IT systems on a defined cadence (commonly weekly).
- OT vulnerability identification via passive monitoring + vendor advisories (active scanning often unsafe).
- Risk-based patch prioritisation: CVSS + exploitability (KEV catalog) + criticality of affected system.
- Patch SLAs by severity (e.g., critical: 7 days for IT, planned outage windows for OT).
- Documented compensating controls when patches cannot be applied to OT (typical: enhanced monitoring, network controls, system hardening).
- Change management for all patches in OT.

**Evidence:**

- Vulnerability scan reports + remediation tickets
- Patch deployment logs
- Documented compensating controls for unpatched systems with risk acceptance

## Applying to Critical Cyber Systems vs broader environment

| System | Application |
|---|---|
| Critical Cyber Systems | Full implementation; documented in CIP; assessed under CAP |
| Other in-scope systems | Reasonable safeguards; documented as supporting controls |
| Out-of-scope systems | Best-practice security; not part of CIP |

Defining what is and isn't a Critical Cyber System is the most consequential decision in the CIP. Document the rationale and review at least annually.

## Annual cycle

```
Year start:
  Update CIP based on prior-year assessment findings and architectural changes
  Communicate updates to TSA per SD requirements
  ↓
Throughout year:
  Operate the four measures
  Report Cybersecurity Incidents to CISA on the SD timeline
  Maintain Cybersecurity Coordinator availability
  ↓
Per CAP:
  Conduct annual assessment
  Document findings and remediation plan
  ↓
Year end:
  Cycle to next year's CIP update
```
