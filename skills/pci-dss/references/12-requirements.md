# PCI DSS v4.0.1 — The 12 Requirements

Organized into six goals. Numbers in parentheses are the requirement count under each top-level item; v4.0 added many sub-requirements.

## Goal 1: Build and maintain a secure network and systems

### Requirement 1 — Install and maintain network security controls
- Firewall/router rule sets, change control, documentation of CDE topology, anti-spoofing, denial of unauthorised outbound traffic.

### Requirement 2 — Apply secure configurations to all system components
- Hardening standards aligned to industry guidance (CIS, NIST), no vendor defaults (passwords, SNMP strings), one primary function per server (or virtualisation equivalent).

## Goal 2: Protect account data

### Requirement 3 — Protect stored account data
- Minimise storage; never store SAD after authorization (3.3.1).
- PAN rendered unreadable wherever stored: one-way hash with salt; truncation; index tokens; strong cryptography (3.5.1).
- Key management: documented, with split knowledge / dual control for manual operations (3.7).

### Requirement 4 — Protect cardholder data with strong cryptography during transmission
- TLS 1.2+ for transmission over open public networks (4.2.1). End-user messaging (email, IM, SMS) must not transmit unprotected PAN.

## Goal 3: Maintain a vulnerability management program

### Requirement 5 — Protect all systems and networks from malicious software
- Anti-malware on systems commonly affected; anti-malware solutions kept current; periodic evaluation for systems not commonly affected (5.2.3).

### Requirement 6 — Develop and maintain secure systems and software
- Vulnerability ID and risk-ranking (6.3.1); patch within one month for critical (6.3.3); secure SDLC; protections for public-facing web apps (6.4.2 — WAF or equivalent automated solution); change management for code changes (6.5).

## Goal 4: Implement strong access control measures

### Requirement 7 — Restrict access to system components and cardholder data by business need to know
- Role-based access; documented job roles and access privileges; default deny.

### Requirement 8 — Identify users and authenticate access to system components
- Unique IDs (no shared accounts except limited cases with documented justification).
- MFA for all access into the CDE (8.4.2) and for all non-console admin access (8.4.1).
- Strong authentication policies including password complexity OR dynamic analysis of compromised credentials (8.3.6 / 8.6).
- Service / application accounts: phishing-resistant where possible; rotated; monitored (8.6.x).

### Requirement 9 — Restrict physical access to cardholder data
- Visitor controls, badge access, video monitoring, media destruction (9.4.6 — secure destruction per NIST SP 800-88 or equivalent).

## Goal 5: Regularly monitor and test networks

### Requirement 10 — Log and monitor all access to system components and cardholder data
- Log all individual user accesses to CHD; admin actions; access to audit logs; failed authentications; system changes.
- Time-synchronised (10.6); protected from modification (10.5); reviewed daily for security events (10.4.1) — automation acceptable and expected.

### Requirement 11 — Test security of systems and networks regularly
- Quarterly internal vulnerability scans (11.3.1) — authenticated.
- Quarterly external scans by ASV (11.3.2).
- Penetration testing annually and after significant change (11.4).
- IDS / IPS for all CDE traffic (11.5.1).
- Change-detection / file integrity monitoring on critical files (11.5.2).
- New: e-skimming / payment page tampering detection for e-commerce (11.6.1).

## Goal 6: Maintain an information security policy

### Requirement 12 — Support information security with organisational policies and programs
- Information security policy reviewed annually (12.1).
- Targeted risk analyses (12.3.1) for "as defined by the entity" requirements; documented and reviewed.
- Roles and responsibilities; security awareness (12.6); third-party service provider management with PCI evidence (12.8); incident response plan tested annually (12.10).

## Future-dated requirements (formerly best-practice)

A subset of v4.0 requirements were "future-dated" until **31 March 2025** to give entities time to transition. As of v4.0.1 in effect, those are now in force. Verify each requirement's effective date during scoping.

## Customized Approach

Available for most requirements. To use it for a given requirement:

1. Document the customized control(s) and their objective.
2. Perform and document a Targeted Risk Analysis (12.3.2).
3. Have the QSA validate that the customized control meets the requirement's objective.
4. Maintain documentation for the assessment cycle.

QSAs can refuse to validate a customized control they assess as inadequate. Plan accordingly.
