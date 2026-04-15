# Working Papers Template

A working paper documents the test of a specific control over a specific period. It is the auditor's primary evidence and the source of truth in any external review.

## Standard sections

1. **Header**
   - Control ID and description
   - In-scope system
   - Period covered
   - Tester / preparer
   - Reviewer
   - Date prepared / date reviewed

2. **Control objective and risk**
   - The financial-statement risk this control addresses
   - The COSO principle and ITGC domain it maps to

3. **Control description**
   - What the control is, who performs it, how often, what the trigger is

4. **Test procedure**
   - The procedure performed (inquiry / observation / inspection / re-performance)
   - Population definition
   - Sampling method (random, systematic, judgmental) and sample size
   - Pass criteria

5. **Population evidence**
   - How the population was obtained (system query, export, system-generated report)
   - Completeness validation (e.g., reconciling the export to a system count)

6. **Sample list**
   - Items selected with justification

7. **Test results**
   - Per-sample evidence references and pass/fail
   - Exceptions documented in detail

8. **Conclusion**
   - Operating effectiveness conclusion: effective / ineffective
   - Aggregate exception count
   - Severity classification per `deficiency-tracking.md` for any failures

9. **Linked artifacts**
   - Evidence files (organised by sample number) in immutable storage
   - Cross-references to related controls

## Sample-size guidance

Aligned to AICPA / PCAOB sampling guidance.

| Control frequency | Sample size (typical) |
|---|---|
| Annual | 1 (full population) |
| Quarterly | 4 (full population) |
| Monthly | 2–5 |
| Weekly | 5–15 |
| Daily | 20–40 (statistical) or population-based with exception search |
| Continuous (population-based testing) | Test 100% of population for an exception condition |

For continuous population-based testing (e.g., "all production changes had a recorded approver"), document the exception query, the population size, and any exceptions found. This is more powerful than sampling and is increasingly favoured.

## Evidence quality checklist

- [ ] Population is system-generated (not manually compiled)
- [ ] Population completeness is validated independently
- [ ] Each sample has primary-source evidence (not a screenshot of a tool that summarises the source)
- [ ] Evidence is timestamped and attributable to a specific actor
- [ ] Evidence is captured at or near the time the control operated (not reconstructed later)
- [ ] Reviewer is independent of preparer
- [ ] Working paper status is "Reviewed" before close of audit period

## Common documentation gaps

- Population obtained from the same system the control operates in, with no completeness check.
- Sample evidence is a screenshot of a dashboard; can't be re-derived.
- Reviewer is the same person as preparer.
- Conclusion is "passed" with no explanation of how each sample was assessed.
- Working paper updated after the period; original timestamps lost.

## Continuous-monitoring working papers

For continuous controls, the working paper looks different:

- Population = 100% of events.
- Test = automated query / detection rule.
- Evidence = the rule definition + execution log + alert/ticket records for any exceptions.
- Sample size discussion replaced with "100% population tested via automated control."

Auditors will challenge the rule's completeness (does it catch what it should?) and the response process (are tickets resolved?). Be prepared to demonstrate both.
