# Annex A Controls (ISO/IEC 27001:2022)

The 2022 revision reorganized controls into **four themes** with **93 controls total**. Each control is cataloged in ISO/IEC 27002:2022 with implementation guidance. This reference summarizes the themes and highlights commonly-asked-about controls — it is not a substitute for the paid standard text.

## Theme overview

| Theme | Range | Count | What it covers |
|---|---|---|---|
| A.5 Organizational | A.5.1 – A.5.37 | 37 | Policies, governance, roles, supplier relationships, incident management, compliance |
| A.6 People | A.6.1 – A.6.8 | 8 | Screening, terms of employment, awareness, disciplinary, remote working |
| A.7 Physical | A.7.1 – A.7.14 | 14 | Secure areas, equipment, cabling, disposal |
| A.8 Technological | A.8.1 – A.8.34 | 34 | Access, cryptography, development, network, vulnerabilities, logging, backup |

## New controls added in 2022

| Control | Topic | Why it was added |
|---|---|---|
| A.5.7 | Threat intelligence | Formalizes proactive monitoring of external threat landscape |
| A.5.23 | Information security for use of cloud services | Acknowledges cloud as the default deployment model |
| A.5.30 | ICT readiness for business continuity | Links ISMS to BCP explicitly |
| A.7.4 | Physical security monitoring | Covers surveillance systems |
| A.8.9 | Configuration management | Formalizes secure baselines |
| A.8.10 | Information deletion | Data disposal beyond physical media |
| A.8.11 | Data masking | Privacy-preserving development/testing |
| A.8.12 | Data leakage prevention | DLP controls |
| A.8.16 | Monitoring activities | Formalizes security monitoring |
| A.8.23 | Web filtering | User-directed browsing protection |
| A.8.28 | Secure coding | Secure SDLC practices |

## Commonly-cited controls (quick reference)

| Control | Topic |
|---|---|
| A.5.1 | Policies for information security |
| A.5.9 | Inventory of information and other associated assets |
| A.5.10 | Acceptable use of information and other associated assets |
| A.5.15 | Access control (policy) |
| A.5.16 | Identity management |
| A.5.17 | Authentication information |
| A.5.19 | Information security in supplier relationships |
| A.5.24 | Information security incident management planning and preparation |
| A.5.37 | Documented operating procedures |
| A.6.3 | Information security awareness, education and training |
| A.7.1 | Physical security perimeters |
| A.8.2 | Privileged access rights |
| A.8.3 | Information access restriction |
| A.8.5 | Secure authentication |
| A.8.7 | Protection against malware |
| A.8.8 | Management of technical vulnerabilities |
| A.8.13 | Information backup |
| A.8.15 | Logging |
| A.8.20 | Networks security |
| A.8.24 | Use of cryptography |
| A.8.25 | Secure development life cycle |
| A.8.29 | Security testing in development and acceptance |
| A.8.32 | Change management |

## Attribute-based classification (new in 2022)

Controls are tagged with five attributes. Useful for mapping to other frameworks.

| Attribute | Values |
|---|---|
| Control type | Preventive / Detective / Corrective |
| Information security properties | Confidentiality / Integrity / Availability |
| Cybersecurity concepts | Identify / Protect / Detect / Respond / Recover (aligns with NIST CSF) |
| Operational capabilities | Governance, Asset management, Identity and access management, Physical security, etc. |
| Security domains | Governance and ecosystem, Protection, Defense, Resilience |

## Statement of Applicability (SoA)

Every control in Annex A must appear in the SoA with one of:
- **Included** — with a short control description, implementation status, and justification (usually a linked risk or legal requirement)
- **Excluded** — with justification (control not relevant to scope)

Exclusions must be defensible. Auditors commonly challenge blanket exclusions of physical controls when cloud-hosted — the control is still applicable; it's just inherited from the cloud provider.

## Authoritative source

- ISO/IEC 27001:2022, *Information security, cybersecurity and privacy protection — Information security management systems — Requirements*
- ISO/IEC 27002:2022, *Information security controls* (implementation guidance; purchase required)
