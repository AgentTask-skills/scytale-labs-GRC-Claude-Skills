# AIMS Structure (ISO/IEC 42001:2023)

ISO 42001 follows the ISO management-system format (Annex SL). If you're familiar with ISO 27001 or ISO 9001, the structure will feel familiar — Clauses 4–10 define the management system, Annex A catalogs controls.

## Clauses 4–10 overview

| Clause | Topic | What auditors look for |
|---|---|---|
| 4 Context | Internal/external issues, interested parties, AIMS scope | Documented scope, stakeholder map, AI-specific issues |
| 5 Leadership | Top management commitment, AI policy, roles | Signed AI policy, accountable executive, documented responsibilities |
| 6 Planning | AI risk and opportunity actions, objectives, AI impact assessment | Risk methodology, measurable objectives, impact-assessment process |
| 7 Support | Resources, competence, awareness, communication, documented information | Competence records, AI-specific training, document control |
| 8 Operation | Operational planning and control, AI impact assessment execution, AI system lifecycle | Lifecycle controls, impact assessments performed, third-party management |
| 9 Performance evaluation | Monitoring, measurement, internal audit, management review | Metrics, internal audit reports, management review minutes |
| 10 Improvement | Nonconformity, corrective action, continual improvement | Corrective actions closed, lessons learned |

## What's unique vs ISO 27001

- **Clause 6.1.4 AI system impact assessment** — a required, documented assessment of impacts on individuals, groups, and societies. No analogue in ISO 27001.
- **Clause 8.3 AI system impact assessment** — execution of that process for actual systems.
- **Clause 8.4 data for AI systems** — specific controls for training, validation, and test data.
- **Annex A** has AI-specific control categories (AI policy, internal organization, resources for AI systems, impact assessment, AI lifecycle, data for AI, use, third-party).

## Scoping the AIMS

Three common patterns:

1. **Parallel AIMS alongside ISMS** — separate documentation; shared governance. Clean but creates overhead.
2. **Integrated management system** — one integrated manual covers both, with AI-specific clauses and controls called out. Most efficient for organizations already running ISO 27001.
3. **AIMS scoped narrowly to high-impact AI** — FAQ chatbots excluded; pricing models, hiring tools, medical triage included. Reduces surface while covering what matters.

## Relationship to other standards

| Standard | Relationship |
|---|---|
| ISO/IEC 22989 | Defines AI terminology; 42001 references it. |
| ISO/IEC 23894 | AI risk management guidance; complements 42001 Clause 6.1. |
| ISO/IEC 42005 | Guidance on AI system impact assessment (supports 8.3). |
| ISO 27001 | Information security management — 42001 AI systems usually also need ISO 27001 or equivalent. |
| NIST AI RMF | Voluntary framework; not a management system. Many 42001 controls can be mapped to NIST AI RMF functions (Govern, Map, Measure, Manage). |
| EU AI Act | Regulation, not standard. 42001 can serve as the compliance backbone for high-risk AI systems; a harmonized standard will likely emerge. |
