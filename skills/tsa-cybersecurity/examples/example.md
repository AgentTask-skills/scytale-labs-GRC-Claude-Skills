# Example: Building a CIP for a TSA-designated pipeline operator

**Prompt:**

> We're a designated pipeline operator. We need to update our Cybersecurity Implementation Plan for the new year. What should I focus on?

**What Claude should do with the `tsa-cybersecurity` skill loaded:**

1. Confirm scope: SD Pipeline-2021-02 (current revision) applies; CIP must cover Critical Cyber Systems (CCS) for the four measures.
2. Walk through the four measures from `references/four-cybersecurity-measures.md`, asking targeted questions per measure:
   - Segmentation: any new IT-OT bridges added since last year?
   - Access: PAM coverage in OT? Phishing-resistant MFA for engineering workstations?
   - Monitoring: new detection use cases for OT-specific threats (e.g., FROSTYGOOP, PIPEDREAM-class)?
   - Patch: vulnerabilities in OT components (HMIs, historians, PLCs) — review vendor advisories and CISA KEV.
3. Refresh the CCS inventory; document changes; ensure everything in the inventory has the four measures applied.
4. Review the Cybersecurity Coordinator role assignments and 24/7 availability.
5. Verify CISA reporting runbook: who calls, in what timeline, with what content.
6. Update the CAP for the upcoming annual assessment; schedule the assessment with an independent assessor.
7. Cross-walk against NIST SP 800-82 Rev. 3 and ISA/IEC 62443 to demonstrate coverage and surface gaps.
