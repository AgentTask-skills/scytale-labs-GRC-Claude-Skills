# Self-Assessment Questionnaire (SAQ) Types

SAQs are validation tools for merchants and service providers whose acquirers permit self-assessment instead of a Report on Compliance (ROC). The right SAQ depends on payment channel, technology, and storage practices.

## Merchant levels (Visa thresholds; brands vary slightly)

| Level | Annual Visa transactions | Validation |
|---|---|---|
| 1 | ≥ 6M (any channel) or any merchant breached | ROC by QSA + ASV scans |
| 2 | 1M–6M | SAQ (or ROC at acquirer discretion) + ASV scans |
| 3 | 20K–1M e-commerce | SAQ + ASV scans |
| 4 | < 20K e-commerce or < 1M total | SAQ; scan requirements per acquirer |

Service providers have parallel levels (Level 1: ≥ 300K transactions/year stored, processed, or transmitted on behalf of merchants).

## SAQ types (v4.0)

| SAQ | Who it's for | Number of requirements (approx) |
|---|---|---|
| **A** | Card-not-present merchants outsourcing all payment processing to a validated third party (e.g., redirect/iframe to Stripe, Adyen). Merchant never electronically stores, processes, or transmits CHD. | ~20 |
| **A-EP** | E-commerce merchants partially outsourcing payment via a direct post / JavaScript hosted on the merchant's site. Merchant doesn't receive CHD on its servers but its environment can affect the integrity of the payment page. | ~150 |
| **B** | Merchants using only imprint machines or standalone, dial-out terminals with no electronic storage. No internet connectivity. | ~40 |
| **B-IP** | Merchants using only standalone, IP-connected POI devices with no electronic storage. | ~70 |
| **C** | Merchants with payment application systems connected to the internet, no electronic CHD storage. | ~150 |
| **C-VT** | Merchants using only web-based virtual terminal on a single computer. No electronic storage. | ~80 |
| **P2PE** | Merchants using only PCI-listed P2PE solutions, no electronic CHD storage. | ~30 |
| **D-Merchant** | All other merchants — catch-all, full DSS scope. | ~330 |
| **D-Service Provider** | All service providers eligible for SAQ. | ~370 |
| **SPoC** | Merchants using only PCI-listed SPoC (software-based PIN entry on COTS) solutions. | TBD per spec |

## Choosing the right SAQ — flowchart logic

```
Is the merchant a service provider? → SAQ D-SP (or ROC if Level 1)
Are all payments via PCI-listed P2PE? → SAQ P2PE
Is it card-present, standalone dial-out only? → SAQ B
Is it card-present, standalone IP terminal only? → SAQ B-IP
Is it card-present, web-based virtual terminal only? → SAQ C-VT
Is it card-present, integrated POS? → SAQ C (no storage) or SAQ D
Is it e-commerce, fully redirected to a validated third party? → SAQ A
Is it e-commerce with merchant-side script affecting payment page? → SAQ A-EP
Anything else → SAQ D-Merchant
```

If two channels are used (e.g., card-present + e-commerce), most acquirers require the most-comprehensive applicable SAQ (often D), or separate validations per channel.

## Annual cadence

- Self-assessment annually.
- ASV scans: quarterly when in scope.
- Pen test: annually (Req 11.4.3) and after significant change.
- Attestation of Compliance (AoC): submitted to acquirer annually.

## Typical SAQ-A reduction strategy for SaaS

E-commerce SaaS often progress from D → A-EP → A by:
1. Switching from server-side card collection to a redirect or hosted iframe (e.g., Stripe Checkout, Adyen Drop-in).
2. Removing all CHD-handling code and dependencies.
3. Documenting the reduction in scope.
4. Validating with the acquirer.

This is the single largest scope-reduction lever and worth significant engineering investment.
