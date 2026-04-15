# Access Management Controls

The most heavily-tested ITGC domain. Auditors expect concrete, time-bound, role-aware controls with reliable evidence.

## Standard control set (in-scope financial systems)

### Provisioning

- **Control:** New access to in-scope systems requires documented approval from the user's manager and the system owner before the account is enabled.
- **Evidence:** ITSM ticket with manager + system-owner approval timestamps, link to provisioning event in IdP audit log.
- **Frequency:** per event.
- **Sample for Type 2 (6-month period, ~50 new joiners):** typically 25.

### Termination

- **Control:** Access for terminated users is revoked from in-scope systems within [SLA — commonly 24 hours of termination effective date].
- **Evidence:** HRIS termination record + IdP deprovisioning event + targeted application deprovisioning (federated apps via IdP; non-federated via per-app revocation log).
- **Frequency:** per event.
- **Sample for Type 2 (6-month period, ~30 terminations):** typically 25 or full population.

### Periodic User Access Review (UAR)

- **Control:** Quarterly review of all active users in [system] by the system owner. Inappropriate access is removed within [SLA — often 5 business days] of identification.
- **Evidence:** Reviewer-signed UAR report + comparison of pre/post user lists + tickets for any removals.
- **Frequency:** quarterly.
- **Sample for Type 2 (4 quarters in 12-month period):** all four reviews tested.

### Privileged Access

- **Control:** Privileged accounts (production database, infrastructure root, IdP admin, GL super-user) are limited to named individuals with documented justification, MFA enforced, and activity logged.
- **Evidence:** Privileged user list + MFA enforcement attestation + sample log entries showing user/timestamp/action.
- **Frequency:** continuous; reviewed quarterly.

### Segregation of Duties (SoD)

- **Control:** [System] role assignments enforce SoD: no user has both [Role A] and [Role B] (e.g., create vendor + approve payment). Quarterly conflict review covers any temporary exceptions.
- **Evidence:** SoD matrix + role-membership export + exception log.
- **Frequency:** continuous; reviewed quarterly.

### Authentication

- **Control:** Access to in-scope systems requires SSO via the corporate IdP with MFA enforced for all users.
- **Evidence:** IdP policy export + sample login records showing MFA challenge.
- **Frequency:** continuous.

## Walkthrough script (auditor's first request)

For each in-scope system, an auditor will walk through:

1. A real new joiner getting access (ticket → manager approval → provisioning → first login).
2. A real termination losing access (HRIS event → deprovisioning → access removal verification).
3. The most recent UAR (population list → reviewer assignment → review evidence → remediation tickets).
4. The privileged access list (extract, test for unfamiliar names, verify MFA).
5. The SoD matrix and most recent conflict report.

Have these ready before the walkthrough. Reactive evidence-gathering during the audit drives 10x the effort.

## Continuous-monitoring patterns

| Manual control | Continuous equivalent |
|---|---|
| Quarterly UAR with CSV export | Daily diff job comparing IdP groups vs HRIS active employees → ticket on drift |
| Manual termination ticket | HRIS webhook → IdP deprovisioning workflow → per-app revocation jobs with audit log |
| Annual privileged-user review | Real-time alert when privileged group membership changes; weekly reconciliation against approved list |
| Periodic SoD analysis | Inline check at role assignment that blocks toxic combinations |

Continuous controls reduce evidence-collection effort and increase assurance. Auditors generally favour them when documentation, alerting, and resolution evidence are intact.

## Common test exceptions

| Exception | Severity (typical) |
|---|---|
| One terminated user not deprovisioned within SLA, with no production access | Deficiency |
| Multiple terminations missed across the period | Significant deficiency or worse |
| Terminated user's account used post-termination | Material weakness candidate |
| Quarterly UAR not performed for one quarter | Significant deficiency |
| Privileged-access review missing for a critical financial system | Significant deficiency or worse |
| SoD conflicts present and unaddressed | Depends on financial impact; can be material |

See `deficiency-tracking.md` for severity classification framework.
