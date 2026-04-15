# Example: Building a CSF Profile for a mid-market SaaS

**Prompt:**

> We're a 200-person fintech SaaS, SOC 2 Type 2 certified. Our board wants a security strategy framed in NIST CSF terms. Where do we start?

**What Claude should do with the `nist-csf` skill loaded:**

1. Confirm scope of the Profile (whole organisation; production platform).
2. Walk through Profile construction from `references/tiers-profiles.md`, gathering context (mission, fintech regulatory pressures, threat environment).
3. Recommend prioritising Govern (new in 2.0; board-facing) and the supply-chain Categories (GV.SC, ID.SC) given the fintech vendor footprint.
4. Map existing SOC 2 control evidence to CSF Subcategories using the NIST official informative references — most CC controls satisfy multiple Subcategories.
5. Propose target Tiers per Function: GV/ID/PR at Tier 3, DE at Tier 3 with Tier 4 ambitions for fraud detection, RS/RC at Tier 3 with documented incident response and recovery plans tested annually.
6. Suggest a board-friendly dashboard structure: one slide per Function with red/amber/green indicators and the top three initiatives advancing the Profile.
7. Note where CSF stops being enough — for binding control implementation, pair with NIST SP 800-53 or ISO 27002.
