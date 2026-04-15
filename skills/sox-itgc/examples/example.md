# Example: Designing access management controls for NetSuite + Workday

**Prompt:**

> We just IPO'd. Our financial systems are NetSuite (GL + revenue) and Workday (HCM + payroll). Walk me through SOX ITGC access management controls our auditor will expect.

**What Claude should do with the `sox-itgc` skill loaded:**

1. Confirm scope — both systems are in scope (NetSuite for GL/revenue financial data; Workday because payroll posts to GL).
2. For each system, design the standard access management control set from `references/access-management-controls.md`:
   - Provisioning with manager + system-owner approval
   - Termination within 24-hour SLA with verifiable evidence
   - Quarterly UAR by the system owner
   - Privileged-access list with MFA + activity logging
   - SoD matrix (NetSuite: vendor master vs payment approval; Workday: org admin vs HR data)
3. Recommend connecting both systems to the corporate IdP (SCIM-based provisioning where supported); HRIS-driven termination workflow.
4. Push toward continuous monitoring: daily IdP/HRIS drift report; inline SoD checks at role assignment; real-time alerts on privileged-group changes.
5. Outline what the auditor will request in walkthroughs and Type 2 testing (sample sizes from `working-papers-template.md`).
6. Flag adjacent controls auditors will expect: change management for NetSuite saved searches that affect GL totals; computer operations for the integration jobs that move payroll to GL.
