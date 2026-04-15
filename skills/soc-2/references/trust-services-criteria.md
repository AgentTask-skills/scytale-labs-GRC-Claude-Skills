# Trust Services Criteria (TSC)

SOC 2 reports are organized around the AICPA Trust Services Criteria, grouped into five categories. The **Security** (Common Criteria) category is mandatory for every SOC 2; the other four are optional and chosen based on the service commitments made to customers.

## The five categories

| Category | When to include |
|---|---|
| **Security** (mandatory) | Always. Protects against unauthorized access, disclosure, modification. |
| **Availability** | When uptime SLAs matter to customers (e.g., infrastructure, SaaS with contractual availability). |
| **Processing Integrity** | When the service transforms data and customers rely on correctness (e.g., billing, data pipelines, ML scoring). |
| **Confidentiality** | When the service handles non-personal confidential data (IP, financial data, trade secrets). |
| **Privacy** | When the service collects, uses, retains, or discloses personal information as a principal. Often overlaps with GDPR/CCPA programs. |

Picking categories is a business decision shaped by contracts — if customers demand uptime commitments, include Availability; if they pass regulated PII to you under a controller relationship, include Privacy.

## Common Criteria (CC) structure — the Security backbone

The Common Criteria form the core of every SOC 2 and are organized into nine series. Every control in a SOC 2 report maps to at least one CC.

| Series | Theme | Representative criteria |
|---|---|---|
| CC1 | Control environment | Integrity, governance, board oversight |
| CC2 | Communication & information | Internal/external communication of objectives |
| CC3 | Risk assessment | Identify, analyze, respond to risk |
| CC4 | Monitoring activities | Ongoing and separate evaluations |
| CC5 | Control activities | Selection and deployment of controls |
| CC6 | Logical and physical access | Identity, authentication, provisioning, physical security |
| CC7 | System operations | Change detection, monitoring, incident response |
| CC8 | Change management | Authorization, testing, approval of changes |
| CC9 | Risk mitigation | Business continuity, vendor management |

## Category-specific criteria (beyond CC)

When an optional category is in scope, the report adds criteria on top of CC:

- **Availability (A1)** — capacity planning, backup/recovery, environmental protections.
- **Confidentiality (C1)** — identification, protection, and disposal of confidential information.
- **Processing Integrity (PI1)** — inputs are complete/valid; processing is complete/accurate/timely/authorized; outputs are complete/accurate/protected.
- **Privacy (P1–P8)** — notice and choice, collection, use/retention/disposal, access, disclosure, quality, monitoring, governance. The 2017 criteria map closely to GDPR/CCPA principles but are not a substitute for them.

## 2022 points of focus

The 2022 revision added "points of focus" — implementation considerations auditors use to evaluate whether a control meets the criterion. Points of focus are **not controls themselves**; they're guidance for how controls could be designed. Use them to stress-test a control description, not as a checklist to implement verbatim.

## Common scoping traps

- **Over-scoping.** Teams often include Availability and Confidentiality "to be safe." Each added category expands evidence burden and cost. Only include what customer contracts require.
- **Privacy vs Confidentiality confusion.** Privacy covers personal information (PII); Confidentiality covers non-personal confidential data. A SaaS processing customer PII on behalf of the customer is typically a Processor under Privacy (not a Controller) — discuss this with the auditor.
- **Carve-outs.** Sub-service organizations (e.g., AWS, Datadog) can be treated as "carve-out" (their controls excluded from scope, described as customer responsibilities) or "inclusive" (their controls included in your report — rare in practice).

## Authoritative sources
- AICPA, *Trust Services Criteria for Security, Availability, Processing Integrity, Confidentiality, and Privacy* (2017, revised 2022)
- AICPA SSAE 18 AT-C 105 and 205 (examination engagements)
