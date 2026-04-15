# Deficiency Tracking and Severity Classification

PCAOB AS 2201 defines three severity tiers. Classification drives disclosure obligations and remediation urgency.

## Severity tiers

### Control deficiency

A control is missing or operates such that the objective is not met.

- Magnitude could be small.
- No disclosure required by SOX.
- Remediated within management's normal control-improvement process.

### Significant deficiency

A deficiency, or combination, that is *less severe* than a material weakness but important enough to merit attention by those responsible for oversight of financial reporting.

- Reported to the audit committee.
- Documented in the audit's communication of internal control matters.

### Material weakness

A deficiency, or combination, such that there is a *reasonable possibility* that a *material* misstatement of the annual or interim financial statements will not be prevented or detected on a timely basis.

- Disclosed in 10-K and 10-Q ICFR reports.
- Triggers re-evaluation of management's ICFR conclusion.
- Often material to share price; can trigger SEC scrutiny.

## Classification factors

| Factor | What to evaluate |
|---|---|
| Magnitude | Could the deficiency lead to a misstatement of the financial statements? Of how much? |
| Likelihood | Is the misstatement reasonably possible? Remote? Likely? |
| Compensating controls | Do other controls detect the misstatement before reporting? |
| Period of exposure | Did the deficiency exist for the entire period or briefly? |
| Pervasiveness | Is the deficiency isolated or systemic? |
| Sufficient controls operating | Were enough controls operating effectively to provide reasonable assurance despite the deficiency? |

## Worked examples

### Example 1: One missed termination, no production access

- Magnitude: low — user had no financial-system access.
- Likelihood: remote.
- Compensating: terminations swept in monthly reconciliation.
- **Classification: control deficiency.**
- Remediation: tighten HRIS-IdP webhook; document.

### Example 2: Quarterly UAR not performed for one quarter on the GL

- Magnitude: medium — UAR is the primary detective control for inappropriate GL access.
- Likelihood: reasonably possible — without UAR, drift is not caught.
- Compensating: SoD enforced inline; access provisioning still required approval.
- **Classification: significant deficiency.**
- Remediation: perform the missed review; root-cause; calendar reminders + delegated backup reviewer.

### Example 3: Developer with prod-deploy access to ERP, deployed own pricing-engine change

- Magnitude: high — could materially affect revenue.
- Likelihood: reasonably possible — control failed for an actual deployment.
- Compensating: post-deploy reconciliation? Application controls?
- **Classification candidate: material weakness** unless compensating controls are demonstrably effective.
- Remediation: revoke prod-deploy from developers; full review of prior deployments; consider remediation disclosure.

## Tracking workflow

```
Exception identified during testing
  ↓
Document exception in working paper
  ↓
Initial severity assessment by tester
  ↓
Discuss with control owner; confirm root cause
  ↓
Severity validated by SOX PMO / Internal Audit
  ↓
Remediation plan with owner + due date
  ↓
Re-test after remediation (sufficient evidence of operating effectiveness)
  ↓
Close in deficiency log; report status to audit committee at next meeting
```

## Aggregation

Multiple deficiencies that are individually deficiencies may aggregate to a significant deficiency or material weakness if they affect the same risk area or financial-statement assertion. Auditors evaluate aggregation explicitly; the SOX team should track relationships in the deficiency log (e.g., "linked to D-014 and D-021 — same root cause: incomplete IdP integration").

## Disclosure timing

| Type | Disclosure |
|---|---|
| Control deficiency | Internal management report only |
| Significant deficiency | Audit committee; written communication from auditor |
| Material weakness | Disclosed in management's ICFR report (10-K/10-Q); auditor reports adverse opinion on ICFR; investor disclosure may be required |

Remediation of a material weakness must be documented and re-tested before management can assert ICFR is effective in a subsequent period.
