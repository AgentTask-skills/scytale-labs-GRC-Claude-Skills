# FedRAMP Impact Levels

Impact level is determined by FIPS PUB 199 categorisation of the system based on potential impact on confidentiality, integrity, and availability if compromised.

| Level | C / I / A | When to choose | Typical use |
|---|---|---|---|
| **Low** | Low / Low / Low | Public information; no PII or controlled data | Public-facing websites, low-impact collaboration |
| **LI-SaaS (Low-Impact SaaS Tailored)** | Low / Low / Low + tailored | Low-impact SaaS that only collects basic login info; meets specific qualification criteria | Single-purpose SaaS apps; ~125 controls reduced to ~50 |
| **Moderate** | Moderate / Moderate / Moderate (or any single Moderate) | Most agency systems; PII; CUI in some cases | Workflow tools, ITSM, productivity SaaS handling agency data |
| **High** | High / High / High (or any single High) | Law enforcement, emergency services, financial systems where loss could cause severe or catastrophic adverse effect | Intelligence-adjacent, critical-infrastructure-impacting, large-scale agency platforms |

## Selecting impact level

Use FIPS PUB 199 to assess potential impact in each of C/I/A. The system's overall impact level is the highest of the three (high-water mark).

### Confidentiality impact

- Low: limited adverse effect
- Moderate: serious adverse effect (e.g., significant loss of mission capability or financial loss; PII)
- High: severe or catastrophic adverse effect (e.g., loss of life, national security)

### Integrity impact

- Low: minor unauthorized modifications without significant consequence
- Moderate: serious modifications affecting mission-critical decisions
- High: catastrophic modifications

### Availability impact

- Low: short outages tolerable
- Moderate: extended outages cause serious harm
- High: any outage causes catastrophic harm

## Control counts by baseline

| Baseline | Approximate control count (NIST SP 800-53 Rev. 5) |
|---|---|
| Low | ~125 |
| LI-SaaS | ~50 (tailored from Low) |
| Moderate | ~325 |
| High | ~425 |

Each baseline is a starting point. CSPs may add controls based on system-specific risk and may select control enhancements.

## LI-SaaS qualification

To qualify for LI-SaaS, the offering generally must:
- Be a true SaaS (no IaaS/PaaS responsibilities for the customer beyond the application itself)
- Process only low-impact data (no PII beyond user-provided login credentials)
- Use a FedRAMP-authorized underlying infrastructure (e.g., AWS, Azure, GCP at appropriate baseline)
- Operate in a multi-tenant model

LI-SaaS reduces the controls and documentation burden substantially. Confirm eligibility with the FedRAMP PMO before committing.

## Cost and effort scaling

Effort scales roughly linearly with control count, but documentation and ConMon overhead scales superlinearly. Order of magnitude:

| Baseline | Initial preparation effort | Annual ConMon effort |
|---|---|---|
| LI-SaaS | 6–9 months | Modest |
| Low | 9–12 months | Moderate |
| Moderate | 12–18 months | Significant |
| High | 18–30 months | Very significant; dedicated team |

## Reciprocity

A FedRAMP authorization at one level does not automatically grant authorization at a higher level. You can reuse evidence and inheritance, but a new SAR is required.

DoD IL4 and IL5 build on FedRAMP Moderate / High baselines with additional DoD-specific controls. CSPs frequently pursue FedRAMP Moderate first, then add IL4 / IL5 from there.
