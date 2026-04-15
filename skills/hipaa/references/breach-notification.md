# HIPAA Breach Notification Rule

The Breach Notification Rule (45 CFR 164.400–414) requires notification when unsecured PHI is breached.

## Definition (164.402)

A **breach** is the acquisition, access, use, or disclosure of PHI not permitted by the Privacy Rule that compromises the security or privacy of the PHI.

**Unsecured PHI** = PHI not rendered unusable, unreadable, or indecipherable through encryption (per HHS guidance) or destruction. If properly encrypted ePHI is exposed but the key is not, it's typically not a breach.

## Three statutory exceptions (164.402(1))

A breach does **not** include:

1. Unintentional acquisition/use by workforce member acting in good faith and within scope, with no further impermissible use/disclosure.
2. Inadvertent disclosure between authorized persons at the same CE/BA/OHCA, with no further impermissible use/disclosure.
3. Unauthorized recipient could not reasonably have been able to retain the PHI.

## Risk assessment (164.402(2))

When PHI is impermissibly used/disclosed, presume a breach unless the four-factor risk assessment demonstrates a *low probability of compromise*:

1. Nature and extent of PHI involved (identifiers + sensitivity).
2. Unauthorized person who used/received the PHI.
3. Whether PHI was actually acquired or viewed.
4. Extent to which risk has been mitigated.

Document the assessment, the conclusion, and the rationale.

## Notification timing

| Notification | Threshold | Deadline |
|---|---|---|
| Affected individuals (164.404) | All breaches of unsecured PHI | Without unreasonable delay, no later than **60 calendar days** after discovery |
| HHS Secretary (164.408) | ≥ 500 individuals | Same as individual notification: 60 days after discovery |
| HHS Secretary | < 500 individuals | Annually, no later than **60 days after end of calendar year** |
| Prominent media (164.406) | ≥ 500 in a state/jurisdiction | Same: 60 days after discovery |

"Discovery" = the day the breach is known, or by exercising reasonable diligence would have been known, by the CE/BA. Knowledge by any workforce member or agent (other than the person committing the breach) imputes knowledge to the CE/BA.

## Content of individual notice (164.404(c))

- Brief description of what happened, including dates of breach and discovery
- Types of unsecured PHI involved
- Steps individuals should take to protect themselves
- What the CE is doing to investigate, mitigate, and prevent future breaches
- Contact information for questions (toll-free number, email, web, postal address)

Plain language, no jargon. Provide in writing by first-class mail (or email if individual agreed).

## Substitute notice

If contact info is insufficient/out-of-date for ≥10 individuals: substitute notice via web posting (90 days) or major print/broadcast media in geographic areas, with a toll-free number active ≥90 days.

## Business associate obligations (164.410)

BA must notify the covered entity without unreasonable delay, **no later than 60 days** after discovery. CE remains responsible for notifying individuals and HHS unless the BA has been delegated that role in the BAA.

Most BAAs now require BA notice to CE within shorter windows (5–10 days) to give the CE time to comply with its 60-day clock — check your BAA.

## Decision tree

```
Impermissible use/disclosure of PHI
  ↓
Encrypted per HHS guidance? ─ Yes → Generally not unsecured; document and close
  ↓ No
Falls under one of the 3 exceptions? ─ Yes → Document; not a breach
  ↓ No
Perform 4-factor risk assessment → Low probability of compromise?
  ↓ No (presume breach)                    ↓ Yes
Notify within 60 days (individuals;        Document determination;
HHS; media if ≥500)                        no notification required
```

## OCR enforcement signals

OCR pursues breaches with:
- Inadequate risk analyses
- Lack of access controls (especially for laptops/USBs)
- Insufficient BA management
- Late or absent notification
- Disclosures of large data sets to unauthorized recipients

Document everything, including breaches you decide not to notify on. The audit trail is what protects you.
