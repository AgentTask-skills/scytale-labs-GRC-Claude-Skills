# Scytale Open-Source Claude Code Skills for GRC

> Free, MIT-licensed Claude Code skills for governance, risk, and compliance — covering the frameworks compliance teams actually live with. An open-source contribution from [Scytale](https://scytale.ai).

[![License: MIT](https://img.shields.io/github/license/scytale-ai/ops-public-grc-skills?color=blue)](LICENSE)
[![Release](https://img.shields.io/github/v/release/scytale-ai/ops-public-grc-skills?include_prereleases&sort=semver)](https://github.com/scytale-ai/ops-public-grc-skills/releases)
[![Claude Code](https://img.shields.io/badge/claude--code-skills-6B4EFF?logo=anthropic&logoColor=white)](https://docs.claude.com/en/docs/claude-code/overview)
[![Frameworks](https://img.shields.io/badge/frameworks-10-0A1F44)](#whats-inside)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
[![Stars](https://img.shields.io/github/stars/scytale-ai/ops-public-grc-skills?style=social)](https://github.com/scytale-ai/ops-public-grc-skills/stargazers)

## Why this exists

Compliance work is slow because the people doing it are drowning in specialized knowledge — control IDs, evidence templates, cross-framework mappings, audit playbooks. Claude Code is a great collaborator when it has that knowledge loaded. This repo packages it as **ten installable skills** so any engineer, security practitioner, GRC owner, or auditor can turn their terminal into a credible compliance partner — for free, under MIT, forever.

## Built on Scytale expertise + industry best practices

Every skill in this repo is grounded in two sources:

1. **Scytale's experience** helping hundreds of companies — startups through enterprises — get and stay compliant across SOC 2, ISO 27001, ISO 42001, GDPR, HIPAA, PCI DSS, SOX ITGC, and more. The patterns, working styles, and "what auditors actually ask for" guidance reflects what we see across real engagements every day.
2. **The authoritative public standards and best-practice references** — AICPA Trust Services Criteria, ISO/IEC 27001:2022, NIST SP 800-53 Rev. 5, NIST CSF 2.0, GDPR Articles + EDPB guidance, 45 CFR (HIPAA), PCI DSS v4.0.1, PCAOB AS 2201, ISA/IEC 62443, NIST SP 800-66 / 800-82 / 800-137, TSA Security Directives, and more.

The skills themselves are vendor-neutral and product-agnostic — they don't promote Scytale's platform. Use them on any project, in any company, regardless of your compliance stack.

## What's inside

| Skill | Activates on | SKILL.md |
|---|---|---|
| `soc-2` | SOC 2 TSC, Type 1/2, evidence, auditor prep | [view](skills/soc-2/SKILL.md) |
| `iso-27001` | ISMS, Annex A (93 controls), risk assessment | [view](skills/iso-27001/SKILL.md) |
| `iso-42001` | AI Management System, AI risk, AI controls | [view](skills/iso-42001/SKILL.md) |
| `gdpr` | Lawful bases, DSR, DPIA, ROPA, transfers | [view](skills/gdpr/SKILL.md) |
| `hipaa` | Privacy/Security Rules, BAA, breach notification | [view](skills/hipaa/SKILL.md) |
| `pci-dss` | v4.0 requirements, SAQs, CDE scoping | [view](skills/pci-dss/SKILL.md) |
| `sox-itgc` | Access, change, operations, development, working papers | [view](skills/sox-itgc/SKILL.md) |
| `nist-csf` | CSF 2.0 Functions, Tiers, Profiles | [view](skills/nist-csf/SKILL.md) |
| `fedramp` | Impact levels, NIST 800-53 control families, SSP | [view](skills/fedramp/SKILL.md) |
| `tsa-cybersecurity` | Pipeline/rail/aviation Security Directives | [view](skills/tsa-cybersecurity/SKILL.md) |

## Install

```bash
git clone https://github.com/scytale/claude-skills-grc
cd claude-skills-grc
./scripts/install.sh
```

The script symlinks each skill into `~/.claude/skills/<name>/`. Use `--dry-run` to preview, `--force` to overwrite existing symlinks.

**Manual install** — copy any single skill you want:

```bash
cp -r skills/soc-2 ~/.claude/skills/soc-2
```

Restart your Claude Code session and the skills auto-activate based on the conversation topic.

## Usage

Each skill declares a trigger in its frontmatter `description`. Claude loads the skill when your prompt matches. Try any of these in a fresh session:

```
Walk me through a SOC 2 Type 2 gap assessment for a 40-person SaaS.
```

```
Design SOX ITGC access management controls for a NetSuite + Workday environment.
```

```
Draft a GDPR ROPA entry for a transactional email vendor.
```

When a skill is active, Claude cites specific control IDs, pulls in templates from the skill's `references/` folder on demand, and flags anything that requires a licensed auditor or lawyer.

## How Claude Code skills work

A skill is a directory containing a `SKILL.md` file with YAML frontmatter (`name`, `description`, `when_to_use`). Claude auto-discovers skills in `~/.claude/skills/` and activates them when your conversation matches the description. The `SKILL.md` stays short; longer reference material (control lists, templates, checklists) lives in `references/` and gets loaded on demand. Learn more in [Anthropic's Claude Code docs](https://code.claude.com/docs/en/skills).

These skills follow the [Agent Skills open standard](https://agentskills.io), so they work with any Agent Skills-compliant tool — not just Claude Code.

## Contributing

PRs welcome — new frameworks, improved references, better example prompts, bug fixes. Before you open a PR:

1. Read [CONTRIBUTING.md](CONTRIBUTING.md) for the authoring style guide.
2. Run `node scripts/validate-skills.mjs` to catch frontmatter/link errors.
3. Use the skill-request issue template if you want a new framework before building it.

For framework requests without a PR, open an issue with the `skill-request` template — we triage weekly.

## About Scytale

[Scytale](https://scytale.ai) is a security and compliance platform that helps companies get and stay compliant across 60+ frameworks, combining automation with dedicated compliance experts. We open-sourced this repo because the knowledge inside Claude Code skills shouldn't be locked behind any vendor — including us. Use these skills freely, on any project, with or without Scytale.

If you'd like the platform that wraps this kind of expertise into automated evidence collection, continuous monitoring, and audit prep, we'd love to talk: [scytale.ai](https://scytale.ai). And if you're a compliance engineer, we're hiring: [scytale.ai/careers](https://scytale.ai/careers/).

## Roadmap

- **v0.2** — publish real benchmark accuracy numbers from `eval/run.mjs` (target: skill-activation precision and answer-quality scoring).
- **v0.3** — add DORA, CMMC, NIS2 based on community demand.
- **v0.4** — `claude-code-plugin.json` for one-command install via the Claude Code marketplace.
- **Future** — sector-specific overlays (healthcare, fintech), cross-walk matrices, localised variants.

## Acknowledgements

- Built on the public work of **NIST, ISO/IEC, AICPA, PCI SSC, HHS OCR, PCAOB, EDPB, CISA, TSA,** and the authors of the authoritative references cited in each skill.
- Inspired by the community-driven project at [sushegaad/Claude-Skills-Governance-Risk-and-Compliance](https://github.com/sushegaad/Claude-Skills-Governance-Risk-and-Compliance) — thank you for proving out the pattern.
- Shaped by the day-to-day experience of Scytale's compliance experts across hundreds of audit engagements.

## Star history

If this repo is useful to you, a ⭐ helps us justify investing more maintainer time — and helps other compliance folks find it.

## License

MIT © 2026 [Scytale](https://scytale.ai). See [LICENSE](LICENSE).

Community contributions are licensed under MIT by their authors.

<!--
Suggested GitHub repo topics (set via repo Settings → Topics):
claude-code, claude, anthropic, compliance, grc, governance-risk-compliance,
soc2, iso27001, iso42001, gdpr, hipaa, pci-dss, sox, fedramp, nist-csf,
cybersecurity, open-source, scytale
-->
