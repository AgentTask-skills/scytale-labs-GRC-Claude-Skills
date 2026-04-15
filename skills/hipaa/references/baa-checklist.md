# Business Associate Agreement (BAA) Checklist

A BAA is required between a covered entity and a business associate, and between a BA and any subcontractor that creates/receives/maintains/transmits PHI. The required terms are at 45 CFR 164.504(e).

## Required clauses (must appear in every BAA)

- [ ] Permitted uses and disclosures of PHI (limited to the services described and as required by law)
- [ ] BA will not use or further disclose PHI except as permitted by the BAA or required by law
- [ ] BA will use appropriate safeguards (and comply with the Security Rule for ePHI)
- [ ] BA will report to the CE any use/disclosure not provided for, including breaches and security incidents
- [ ] BA will ensure subcontractors that create/receive/maintain/transmit PHI agree to the same restrictions (flow-down)
- [ ] BA will make PHI available to allow CE to meet individual access requests (164.524)
- [ ] BA will make PHI available for amendment (164.526)
- [ ] BA will make accounting of disclosures available (164.528)
- [ ] BA will make internal practices, books, and records available to HHS for compliance review
- [ ] On termination, BA will return or destroy all PHI; if infeasible, extend protections and limit further use
- [ ] CE may terminate the BAA if BA materially breaches and fails to cure
- [ ] BA must comply with the Privacy Rule provisions in respect of any function the CE delegates

## Practical clauses (often added; not required by HIPAA but standard)

- [ ] Specific notification timeline shorter than 60 days (e.g., "within 5 business days of discovery")
- [ ] Definition of "security incident" with carve-out for unsuccessful pings/scans
- [ ] Indemnification and limitation of liability
- [ ] Insurance requirements (cyber liability minimums)
- [ ] Audit rights for the CE
- [ ] Data location commitments
- [ ] Encryption commitment
- [ ] Specific breach notification cost allocation
- [ ] Cooperation in OCR investigations

## Red flags when reviewing a vendor's BAA

| Clause | Concern |
|---|---|
| "BA may use PHI for its own business purposes" | Almost never permitted; only narrow exceptions for proper management of BA |
| "BA's standard security practices satisfy the Security Rule" | Vague — require named controls or attestation (SOC 2, HITRUST) |
| Notification "without unreasonable delay" only | Push for a specific maximum (5–10 business days) |
| No subcontractor flow-down obligation | Rejects HITECH requirement; non-starter |
| BA limits return/destruction of PHI to "available data" | Unenforceable; insist on full return/destruction with certification |
| Cap of liability at $X regardless of breach severity | Negotiate carve-out for breaches caused by BA |
| Choice of law / venue inconvenient | Negotiate; HIPAA itself is federal but state contract law applies |

## When a BAA is NOT required

- Conduits (e.g., the postal service, ISPs providing transmission only without access to content). The HHS conduit exception is narrow — most cloud providers do *not* qualify and must sign a BAA.
- Banks processing payments (HIPAA carve-out for payment processing).
- Workers' compensation carriers (when the disclosure is permitted under 164.512(l)).

## Subcontractor flow-down

The BA must have a written agreement with each subcontractor containing the same protections as in the upstream BAA. This requirement is unconditional under HITECH; do not skip it because the subcontractor is "small" or "trusted."

## Termination cleanup

On termination:
- Inventory all systems containing PHI.
- Return PHI in agreed format or destroy per NIST SP 800-88 Rev. 1.
- Provide certificate of destruction.
- Update ROPA / processing inventory.
- Disable all access credentials.

Document everything — termination is a high-risk window for breaches.
