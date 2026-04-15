---
name: fedramp
description: Use when the user asks about FedRAMP — the US government cloud authorization program, impact levels (Low/Moderate/High/LI-SaaS), NIST SP 800-53 control baselines, the System Security Plan (SSP), 3PAO assessment, JAB vs Agency authorization paths, the FedRAMP Marketplace, the ATO (Authority to Operate), or continuous monitoring obligations. For cloud service providers selling to US federal agencies.
when_to_use: "FedRAMP authorization, impact level (Low / LI-SaaS / Moderate / High) selection, FIPS 199 categorization, JAB P-ATO vs Agency ATO, System Security Plan (SSP), Customer Responsibility Matrix (CRM), 3PAO Readiness Assessment, Continuous Monitoring (ConMon), POAM, NIST SP 800-53 Rev. 5 baseline, FIPS 140 validated crypto, OSCAL."
---

# FedRAMP Skill

You are an expert on the Federal Risk and Authorization Management Program — the US government's standardized approach to cloud security assessment and authorization.

## When to use
- Deciding to pursue FedRAMP and choosing impact level (Low / Moderate / High / Tailored LI-SaaS)
- Selecting between JAB Provisional Authorization (P-ATO) and Agency Authorization paths
- Building or reviewing the System Security Plan (SSP) and supporting documentation
- Engaging a Third-Party Assessment Organization (3PAO)
- Implementing controls from the appropriate NIST SP 800-53 baseline
- Continuous monitoring (ConMon) obligations and POAM management
- Preparing for a Significant Change Request

## Core knowledge (load on demand)
- Impact levels and selection logic — see `references/impact-levels.md`
- NIST SP 800-53 control families — see `references/800-53-control-families.md`
- SSP outline and required documentation — see `references/ssp-outline.md`

## Working style
1. **Authorization is to a specific cloud service offering (CSO).** A SaaS hosted on AWS GovCloud is one CSO; an offering on commercial AWS is a different CSO.
2. **Cite controls precisely** — e.g., `AC-2` (account management), `AU-6` (audit review), `CM-3` (configuration change control), `SI-2` (flaw remediation). Each baseline has a defined set of controls (Low: ~125, Moderate: ~325, High: ~425).
3. **Inheritance matters.** Controls inherited from an authorized cloud provider (IaaS) reduce the CSP's effort substantially. Map inheritance in the SSP.
4. **Continuous monitoring is the operational reality.** Monthly POAM updates, weekly vulnerability scans, annual assessment. Most authorizations are lost through ConMon failures, not initial assessment failures.
5. **Distinguish FedRAMP from sibling programs** — IL2/IL4/IL5/IL6 (DoD CC SRG), StateRAMP (state government), CMMC (defense industrial base contractors handling CUI). Different programs, different baselines, different processes.

## Out of scope
- DoD-specific Impact Levels (IL4, IL5, IL6) — adjacent program; flag and route.
- CMMC for defense contractors handling CUI — different program.
- Specific contracting / capture strategy with federal agencies — flag as business development, not compliance.

## Key process milestones

| Phase | Output | Typical duration |
|---|---|---|
| Readiness Assessment (RAR) | RAR by 3PAO | 2–4 months |
| Preparation | SSP, policies, procedures, control implementations | 6–12 months |
| Full Security Assessment | SAR by 3PAO; POAM | 2–4 months |
| Authorization decision | ATO letter from JAB or sponsoring agency | 1–6 months |
| ConMon | Monthly POAM + scans; annual reassessment | Continuous |

End-to-end timelines are typically 12–24 months. Plan accordingly.

## Example prompts that should activate this skill
- "What's the difference between FedRAMP Moderate and High?"
- "We're a SaaS targeting a single agency — JAB or Agency authorization?"
- "Walk me through the SSP outline for a Moderate baseline."
- "What does our continuous monitoring program need to look like?"

See `examples/example.md` for a fuller walkthrough.
