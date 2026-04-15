# Scoping the Cardholder Data Environment (CDE)

The CDE includes all systems, networks, and processes that **store, process, or transmit cardholder data (CHD)** or sensitive authentication data (SAD), plus systems that could **affect the security** of those (connected-to systems).

## Three categories of in-scope systems

1. **CDE systems** — directly handle CHD/SAD.
2. **Connected-to systems** — provide security services (e.g., authentication servers, monitoring) or initiate connections to CDE.
3. **Impacting systems** — can affect security of CDE (e.g., DNS, NTP).

All three categories are in scope. Aggressive segmentation can move (3) and parts of (2) out of scope.

## Segmentation

Network segmentation (and micro-segmentation in cloud) is the primary scope-reduction tool. To rely on segmentation:

- Implement network controls (firewalls, security groups, VPCs, namespaces) that prevent communication between non-CDE and CDE systems except for explicitly defined and necessary flows.
- Document the segmentation in network diagrams and dataflow diagrams (Req 1.2.4 / 1.2.5).
- **Validate segmentation annually** (Req 11.4.5; for service providers, 11.4.6 — every 6 months) via penetration testing focused on segmentation effectiveness.

If segmentation testing fails, all systems on the wrong side of the boundary may be drawn into scope retroactively.

## Cardholder data minimisation

Removing CHD from systems removes them from scope. Tactics:

- **Tokenization** — replace PAN with a non-sensitive token. Validated tokenization service can take systems out of scope.
- **Hosted payment pages** (redirect or iframe to a validated third party) — merchant servers never handle PAN.
- **P2PE** — PCI-listed point-to-point encryption solutions encrypt at the POI; intermediate systems are out of scope.
- **Truncation** — store only first 6 / last 4 digits where possible (still subject to truncation rules).

## What counts as CHD

| Element | In CDE | Storage allowed (rendered unreadable)? |
|---|---|---|
| PAN | Yes | Yes (hash, truncation, tokenization, strong crypto with key management) |
| Cardholder name | Yes (when stored with PAN) | Yes |
| Service code | Yes (when stored with PAN) | Yes |
| Expiration date | Yes (when stored with PAN) | Yes |
| Full track data | Yes | **No** — never after authorization |
| CAV2 / CVC2 / CVV2 / CID | Yes | **No** — never after authorization |
| PIN / PIN block | Yes | **No** — never after authorization |

## Diagrams every assessor requires

1. **Network diagram** — all systems and segmentation boundaries.
2. **Dataflow diagram** — every CHD flow from entry to storage/destruction, including third parties.
3. **System inventory** — every in-scope system with role, OS, software version.

Maintain these diagrams as living documents in version control. Stale diagrams are a top finding.

## Cloud-specific scoping

| Concern | Approach |
|---|---|
| Shared responsibility | The cloud provider's PCI AoC covers their part of the stack; you remain responsible for the configuration and workloads. |
| Multi-tenant services (DB, queues) | If you use a managed service to store/process CHD, that service is in your CDE and the provider's PCI scope must cover it (verify in their AoC). |
| Containers / Kubernetes | Treat CDE as a logical boundary; namespace + network policy + admission control to enforce segmentation. |
| Serverless | Functions that touch CHD are in the CDE; minimize blast radius via scoped IAM roles and encryption. |
| IaC | Configuration drift is a scope risk; enforce via policy as code (OPA, AWS Config Rules). |

## Common scoping mistakes

- Assuming SaaS dashboards that "only show last 4" don't touch CHD; the data path that retrieves it is in scope.
- Treating internal tools that read tokenized data as out of scope without verifying tokens are non-reversible.
- Skipping segmentation testing because nothing changed; required regardless.
- Forgetting backups, log archives, and dev/test environments populated with production data.

## Reducing scope is the highest-leverage activity

A typical e-commerce SaaS that moves to a hosted payment page can drop from SAQ D (~330 requirements) to SAQ A (~20). The engineering cost is real but pays back annually in audit, scanning, and control-maintenance overhead.
