# Example: SAQ selection for an e-commerce SaaS

**Prompt:**

> We're a SaaS that lets customers run online stores. Today we accept cards via a server-side integration with our processor. Our acquirer is asking for SAQ D-Merchant. Is that right? Can we do better?

**What Claude should do with the `pci-dss` skill loaded:**

1. Confirm: server-side card acceptance means CHD touches the merchant servers → SAQ D-Merchant is correct *as currently architected*.
2. Walk the SAQ A vs A-EP vs D decision using `references/saq-types.md`:
   - SAQ A requires *no* CHD on merchant servers (full redirect or iframe to validated third party).
   - SAQ A-EP applies if a merchant-hosted page references third-party payment script but doesn't receive CHD.
3. Recommend the architectural change (move to Stripe Checkout / Payment Element / hosted payment page) and quantify the scope reduction (~330 → ~20 requirements).
4. Outline the migration order: payment-page change → CHD removal from logs/databases/backups → updated DFD/network diagram → segmentation validation → SAQ A self-assessment → AoC to acquirer.
5. Flag follow-on requirements that survive even with SAQ A — Req 6.4.3 (script integrity for payment page), Req 11.6.1 (e-skimming detection), Req 12 (policy), Req 9 (physical for any office location handling card readers).
