# Example: Choosing a FedRAMP path

**Prompt:**

> A federal agency wants to buy our SaaS. It processes their employee PII and some CUI workflow data. Should we pursue JAB or Agency authorization, and at what impact level?

**What Claude should do with the `fedramp` skill loaded:**

1. Categorize the system using FIPS 199: PII + CUI typically pushes Confidentiality and Integrity to Moderate; Availability depends on agency mission criticality. Likely **Moderate** baseline overall.
2. JAB vs Agency:
   - JAB P-ATO is harder to get (limited slots; prioritized by government-wide demand) but reusable across agencies.
   - Agency ATO from the sponsoring agency is faster for a single-agency deal; reusable, but requires re-authorization by other agencies.
   - Recommendation: pursue Agency Authorization with the sponsoring agency now; pursue JAB later if multi-agency demand materializes.
3. Outline the path: 3PAO Readiness Assessment → SSP and supporting docs (`references/ssp-outline.md`) → Full Security Assessment → Agency review → ATO letter → ConMon.
4. Highlight inheritance from underlying IaaS (must be FedRAMP authorized at Moderate or higher) and the Customer Responsibility Matrix the agency will need.
5. Flag FIPS 140-2/140-3 cryptographic module requirement and where it commonly trips up cloud-native architectures.
6. Estimate timeline (12–18 months for first ATO) and ongoing ConMon investment.
