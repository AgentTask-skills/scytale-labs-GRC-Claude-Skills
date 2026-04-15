# Common Evidence Artifacts by Criterion

A practical map of what auditors request and where it usually lives. Not exhaustive — your auditor will tailor requests to your system description.

## Control environment and governance (CC1, CC2)

| Evidence | Typical source |
|---|---|
| Information security policy | Policy management tool / Git repo of signed policies |
| Code of conduct acknowledgment | HRIS (BambooHR, Rippling, Workday) |
| Org chart with security responsibilities | HRIS / Confluence |
| Board meeting minutes covering security | Board portal / signed minutes PDF |
| Security awareness training completion | Training platform (KnowBe4, Vanta training, etc.) |

## Risk assessment (CC3)

| Evidence | Typical source |
|---|---|
| Annual risk assessment report | Risk register (spreadsheet, GRC tool) |
| Risk treatment decisions | GRC tool / ticketing system |
| Threat modeling artifacts for new systems | Architecture review docs |

## Logical and physical access (CC6)

| Criterion | Evidence |
|---|---|
| CC6.1 (logical access) | IdP logs (Okta, Azure AD), RBAC role definitions, sample user access reviews |
| CC6.2 (registration/authorization) | New-hire access request tickets, approval records |
| CC6.3 (removal of access) | Termination tickets with timestamps, deprovisioning script logs |
| CC6.6 (data in transit) | TLS configuration scan, network architecture diagram |
| CC6.7 (data in storage) | Disk/database encryption attestations from cloud provider |
| CC6.8 (prevention/detection of unauthorized software) | EDR dashboards (CrowdStrike, SentinelOne), endpoint inventory |

## System operations (CC7)

| Evidence | Typical source |
|---|---|
| Change detection / integrity monitoring | FIM tool alerts, cloud config-drift reports |
| Vulnerability scan reports | Scanner output (Wiz, Qualys, Tenable) + remediation tickets |
| Incident response tickets | Incident management tool (PagerDuty, Jira) |
| Monitoring/alerting coverage | Alert catalog, runbook links |

## Change management (CC8)

| Evidence | Typical source |
|---|---|
| Code change records | Git PR history with approvals |
| CI/CD pipeline config | GitHub Actions / GitLab CI definitions |
| Production deployment logs | Deployment tool (ArgoCD, Spinnaker) |
| Emergency change documentation | Post-incident tickets with retroactive approval |

## Risk mitigation (CC9)

| Evidence | Typical source |
|---|---|
| Business continuity / DR plan | Signed document + annual test report |
| DR test results | Tabletop exercise notes, failover drill logs |
| Vendor risk assessments | TPRM tool / questionnaire library |
| Critical vendor contracts with security terms | Contract repository |

## Availability (A1) — if in scope

- Capacity monitoring dashboards
- Backup job logs with success rates and restore test results
- Environmental monitoring (datacenter / colo) — typically covered by cloud provider SOC 2 (carve-out)

## Processing integrity (PI1) — if in scope

- Input validation specs
- Error-handling logs
- Reconciliation reports (e.g., billing matches events processed)
- Output quality checks

## Privacy (P1–P8) — if in scope

- Published privacy notice
- Consent records (if consent is a lawful basis)
- DSR (data subject request) ticket history
- Data retention schedule and deletion job logs
- Vendor DPAs

## Sampling tips

For Type 2, auditors usually request:
- **List of all instances** in the period (e.g., all production changes, all terminations)
- **Random sample** drawn from that list
- **Full evidence** for each sampled instance

Maintain systems that can export complete lists on demand — scrambling to reconstruct history from Slack is the single largest source of audit pain.
