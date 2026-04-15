# Example: Scoping an ISMS for a growing SaaS

**Prompt:**

> We're a 120-person SaaS with engineering in Berlin and Lisbon, sales in NYC, and a customer data plane running in AWS eu-west-1. We want ISO 27001 but keep tripping over scope. What's a defensible, tight scope?

**What Claude should do with the `iso-27001` skill loaded:**

1. Recommend scoping to the **product and engineering function** (Berlin + Lisbon) plus the AWS eu-west-1 production environment. Exclude sales/marketing unless they process customer data directly.
2. Draft the scope statement using `references/isms-scope-template.md`.
3. Flag which Annex A controls are candidates for reduced scope via cloud-provider inheritance (most of A.7 physical).
4. Walk through SoA-level justification for two controls likely to be contested (`A.7.4` physical security monitoring; `A.11.1.4` — wait, that's 2013; use 2022 control IDs like `A.7.4`).
5. Recommend starting risk assessment with 10–20 top risks covering customer data, source code, and access management, rather than an exhaustive 200-entry register.
6. Suggest internal audit and management review cadence aligned to the 3-year certification cycle.
