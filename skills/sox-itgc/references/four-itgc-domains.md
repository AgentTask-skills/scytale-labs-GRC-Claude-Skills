# The Four ITGC Domains

ITGCs are organised around four domains. Every in-scope system should have controls covering each domain (some may be inherited from a service organisation; document with a SOC 1 reference).

## 1. Access Management

**Risk:** Unauthorised users gain access to financially-relevant systems and could initiate, approve, modify, or conceal transactions.

**Typical controls:**

- New-hire access provisioning with documented approval (manager + system owner).
- Termination access revocation within an SLA (commonly 24 hours, often required same-day for sensitive roles).
- Privileged-access management with logging and break-glass procedures.
- Periodic user-access reviews (commonly quarterly) by application/system owners.
- Segregation of Duties (SoD) controls preventing toxic combinations (e.g., create vendor + pay vendor).

See `access-management-controls.md` for detailed control design and testing.

## 2. Change Management

**Risk:** Unauthorised or unintended changes to in-scope systems alter financial data or processing logic.

**Typical controls:**

- All changes (code, config, database, infrastructure) tracked in a system of record.
- Authorisation by an appropriate approver before deployment.
- Testing in non-production and documented.
- Segregation between developer (writes code) and deployer (releases to prod).
- Emergency change procedures with retroactive review.
- Change advisory board (or equivalent) for material changes.

See `change-management-controls.md` for detailed control design and testing.

## 3. Computer Operations

**Risk:** System availability or batch processing failures cause incomplete, inaccurate, or untimely financial data.

**Typical controls:**

| Sub-area | Example controls |
|---|---|
| Job scheduling | Scheduled financial jobs are documented; job failures are alerted, triaged, and resolved with documented evidence. |
| Backups | Backups run on schedule; failures alerted; success rate monitored. |
| Restoration testing | Periodic test restoration (typically annual) to confirm backups are usable for recovery. |
| Incident management | Incidents affecting financial systems are tracked, escalated, communicated, and post-mortemed. |
| Capacity / performance | Monitoring with thresholds; capacity reviews ensure systems can support financial close. |

Cloud-native equivalents:
- Job scheduling → CloudWatch Events / EventBridge / Cron jobs in orchestrators.
- Backups → AWS Backup / GCP Backup and DR / Azure Backup with policy compliance dashboards.
- Restoration testing → quarterly or annual restore drills; documented runbooks.

## 4. System Development

**Risk:** New systems or major upgrades introduce errors that affect financial processing or migrate data incorrectly.

**Typical controls:**

- Documented SDLC with security and audit checkpoints.
- Requirements traceability (especially for changes affecting financial calculations).
- User acceptance testing with documented sign-off.
- Data conversion / migration validated with reconciliation evidence.
- Go-live approvals from business and IT.
- Post-implementation review documenting lessons learned.

System Development is sometimes under-emphasised because companies don't deploy major new systems each year — but when they do (a new ERP, a consolidation tool, a data warehouse migration), it becomes the highest-risk area for a SOX cycle.

## Cross-domain themes

| Theme | Where it shows up |
|---|---|
| Documentation | All four domains; auditors test documentation as part of design |
| Segregation of duties | Access (RBAC), Change (dev/deploy split), Operations (oversight separation) |
| Logging and monitoring | All four; required for detective controls and forensic evidence |
| Vendor / SOC 1 reliance | Sub-service organisations (cloud, hosted ERP) — review their SOC 1 ISAE 3402 reports and document complementary user entity controls (CUECs) you've implemented |
| Continuous monitoring | Ideal end state for all four; replaces sample-based testing with population-based assurance |
