# Change Management Controls

Tests whether all changes to in-scope systems are authorised, tested, approved, and traceable.

## Standard control set

### Change record completeness

- **Control:** Every change to [in-scope system] (code, database schema/data, configuration, infrastructure) is recorded in [system of record — Jira, GitHub, ServiceNow] with type, summary, environment, and links to related artifacts.
- **Evidence:** Change records for the period; reconciled against deployment logs to verify completeness.
- **Frequency:** continuous.

### Authorisation

- **Control:** Changes are authorised by an appropriate approver before deployment. Authorisation criteria differ by change type (low-risk: peer review; medium: tech lead; high: change advisory or system owner).
- **Evidence:** Approval signatures (PR reviews; ticket approvals) tied to the change record.
- **Frequency:** per change.

### Testing

- **Control:** Changes are tested before deployment. Testing evidence is retained (automated test results, manual UAT sign-off, or both depending on change type).
- **Evidence:** CI/CD test reports; UAT sign-off documents.
- **Frequency:** per change.

### Segregation between development and deployment

- **Control:** Developers do not have direct deployment access to production. Deployment is performed via automation (CI/CD) or by a separate role that did not author the change.
- **Evidence:** RBAC config showing dev vs deploy separation; deployment logs showing actor.
- **Frequency:** continuous.

### Emergency change

- **Control:** Emergency changes follow a defined procedure: minimal approval before deployment to restore service; full retroactive approval, root-cause documentation, and review within [SLA — typically 5 business days].
- **Evidence:** Emergency change ticket with retroactive approval; post-incident review.
- **Frequency:** per emergency change.

### Database changes

- **Control:** Direct production database changes outside of application code follow change management with elevated approval and DBA execution. Logs capture the executor and statements.
- **Evidence:** DB change tickets; audit log of executed statements.
- **Frequency:** per change.

### Infrastructure-as-code (IaC) changes

- **Control:** Changes to in-scope infrastructure (Terraform, Pulumi, CloudFormation) are version-controlled, peer-reviewed, and applied via CI/CD. Manual console changes are detected and reconciled.
- **Evidence:** PRs with approvals; CI logs; drift-detection reports.
- **Frequency:** continuous.

## Sampling for Type 2

| Population | Sample size (typical) |
|---|---|
| Hundreds of changes per period | 25–40 |
| Thousands of changes per period | 40–60 (or risk-stratified — high-risk full population, low-risk sample) |
| Emergency changes (small population) | Full population if ≤25 |
| Database changes outside CI/CD | Full population if ≤25 |

## Walkthrough script

1. Pick the most recent production deployment.
2. Trace from change ticket → PR / commits → approvals → CI test results → deployment record → production verification.
3. Pick the most recent emergency change. Verify retroactive review.
4. Pick the most recent IaC change. Verify the applied diff matches the approved PR.
5. Verify dev does not have direct prod-deploy access.

## Continuous-monitoring patterns

| Manual control | Continuous equivalent |
|---|---|
| Reviewing a sample of PRs for evidence | Branch protection enforces required reviewers + required CI checks; report shows enforcement is active 100% of the period |
| Quarterly drift detection | Real-time IaC drift alerts; daily reconciliation report |
| Manual approval ticket | Pull-request-as-change-record with codified approvers |

## Common test exceptions

| Exception | Typical severity |
|---|---|
| Single change deployed without recorded approval | Deficiency (often) |
| Pattern of changes without approval | Significant deficiency |
| Emergency change with no retroactive review | Deficiency to significant deficiency |
| Developer with prod-deploy access used it to deploy own code | Significant deficiency or worse |
| Population reconciliation shows undocumented production changes | Material weakness candidate (completeness failure) |

## Cloud / DevOps mappings

- **Branch protection** → control evidence for "required reviews."
- **GitHub Actions / GitLab CI required workflows** → testing evidence.
- **OIDC for deployment + scoped roles** → segregation of duties.
- **AWS CloudTrail / GCP Audit Logs / Azure Activity Log** → completeness reconciliation source.
- **Drift detection (Terraform plan in CI; AWS Config)** → out-of-band-change detection.
