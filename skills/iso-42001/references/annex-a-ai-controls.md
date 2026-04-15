# Annex A — AI Controls (ISO/IEC 42001:2023)

Annex A organizes AI-specific controls into **9 control objectives** with **38 controls**. Annex B provides implementation guidance.

## Control objectives at a glance

| Section | Objective | Representative controls |
|---|---|---|
| A.2 Policies related to AI | Establish and maintain AI policies | A.2.2 (AI policy), A.2.3 (alignment with other policies), A.2.4 (review) |
| A.3 Internal organization | AI roles, responsibilities, reporting | A.3.2 (AI roles and responsibilities), A.3.3 (reporting of concerns) |
| A.4 Resources for AI systems | Document and manage AI resources (data, tooling, compute, human) | A.4.2–A.4.6 covering each resource type |
| A.5 Assessing impacts | Process for AI impact assessments | A.5.2 (impact assessment process), A.5.3 (documentation), A.5.4 (assessing impact on individuals/groups) |
| A.6 AI system lifecycle | Manage development through retirement | A.6.1.2 (objectives for responsible AI), A.6.2.x (development lifecycle), A.6.2.6 (verification and validation), A.6.2.7 (deployment), A.6.2.8 (operation/monitoring) |
| A.7 Data for AI systems | Manage data quality, provenance, preparation | A.7.2 (data for development and enhancement), A.7.3 (acquisition), A.7.4 (quality), A.7.5 (provenance), A.7.6 (preparation) |
| A.8 Information for interested parties | Communicate about AI systems | A.8.2 (system documentation/info to users), A.8.3 (external reporting), A.8.4 (incident communication), A.8.5 (information to affected individuals) |
| A.9 Use of AI systems | Responsible use, intended purpose | A.9.2 (processes for responsible use), A.9.3 (objectives for responsible use), A.9.4 (intended use) |
| A.10 Third-party and customer relationships | Supplier and customer responsibilities | A.10.2 (allocation of responsibilities), A.10.3 (suppliers), A.10.4 (customers) |

## Highest-leverage controls for most organizations

1. **A.2.2 AI policy** — sets organizational stance on AI ethics, safety, intended use.
2. **A.5.2 AI impact assessment process** — documented method for assessing impacts before deployment.
3. **A.6.2.6 Verification and validation** — model evaluation evidence (accuracy, fairness, robustness).
4. **A.6.2.8 Operation and monitoring** — production monitoring for drift, fairness regression, anomalies.
5. **A.7.4 Quality of data** — data quality acceptance criteria and validation.
6. **A.7.5 Data provenance** — lineage from source to training dataset, including consent/licensing basis.
7. **A.10.3 Suppliers** — assessing third-party model providers (foundation models, MLOps platforms).
8. **A.8.5 Information to affected individuals** — when and how end-users learn an AI is involved in a decision affecting them.

## Mapping to common scenarios

| AI system type | Critical controls |
|---|---|
| Customer-facing GenAI assistant | A.2.2, A.5.2, A.6.2.8, A.8.2, A.8.5, A.9.4, A.10.3 |
| Hiring / candidate scoring | All of the above + A.5.4 (impact on individuals/groups), A.6.2.6 (validation incl. fairness), A.7.5 (provenance for training data) |
| Pricing optimization | A.5.2, A.6.2.6, A.6.2.8, A.10.4 (customer responsibilities for inputs) |
| Internal productivity tool | A.2.2, A.6.2.8, A.9.2 (responsible use processes), A.9.4 (intended use) |

## Implementing Annex A alongside Annex A of ISO 27001

Many organizations will run both standards. Practical tactics:

- **One control register, two views.** Tag each control with its standard(s) and required clauses.
- **Shared governance forum.** AI policy reviews can happen in the existing security committee.
- **Distinct evidence artifacts** for AI-specific controls (impact assessments, model cards) — these don't have ISO 27001 analogues.
