# ISMS Scope Template

ISO 27001 certifies a defined scope, not an entire company. A tight, honest scope is easier to certify and easier to maintain.

## Elements of a scope statement

1. **Organizational scope** — which legal entity, business unit, or product team is covered.
2. **Functional scope** — what activities the ISMS protects (e.g., "design, development, and operation of the Acme Platform SaaS").
3. **Geographic scope** — offices, regions, data center locations.
4. **Information asset scope** — what categories of information the ISMS covers (customer data, source code, employee PII).
5. **Technology scope** — which systems are inside the boundary (cloud accounts, endpoints, SaaS tools).
6. **Exclusions** — explicit boundaries with justification (e.g., "Company-wide marketing systems excluded; no customer data processed").

## Template

> The ISMS covers the design, development, deployment, and operation of the [Product Name] SaaS platform, including all supporting infrastructure, the engineering, security, and operations teams responsible for it, and the [Country/Region] offices of [Legal Entity Name]. The ISMS protects customer data, source code, and operational metadata processed by the platform.
>
> **Included:** production cloud accounts ([AWS/GCP/Azure account IDs]), CI/CD pipelines, source code repositories, developer endpoints, identity provider, HRIS data for employees in scope.
>
> **Excluded:** corporate marketing, sales CRM, non-engineering business operations. These systems do not process customer data and are covered by a separate control environment.

## Common scoping questions

| Question | Typical answer |
|---|---|
| Can I scope to a single product and exclude corporate IT? | Yes — if corporate IT doesn't touch customer data, a product-only scope is cleaner. |
| Do I need to include every AWS account? | Only those that process in-scope information. Sandboxes with synthetic data can often be excluded. |
| What about contractors and vendors? | Include the contracts and vendor management process (A.5.19–A.5.22), but sub-service providers themselves are not in scope — they have their own certifications. |
| Can I expand scope later? | Yes, at any surveillance audit. Start narrow; expand after the first certification cycle. |

## Scope impact on the SoA

Scope determines which Annex A controls are realistically applicable:

- Scoping out physical offices → controls under A.7 (Physical) may be largely inherited from the cloud provider and documented as such.
- Scoping out a customer-facing SaaS to a B2B internal tool → some A.8 (Technological) controls about external-facing systems may be reduced or excluded.

Document every excluded control in the SoA with a justification auditors will accept.
