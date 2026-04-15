# Contributing

Thanks for considering a contribution! This repo exists to make Claude Code a credible GRC collaborator, and every improvement — a tighter trigger description, a clearer reference doc, a better example prompt — moves that forward.

## Ground rules

1. **Content must be public-domain framework knowledge.** Do not copy text from paid standards documents (ISO, PCI SSC, NIST SP pubs, etc.). Summarize in your own words and cite the source.
2. **MIT license.** By opening a PR you agree your contribution is MIT-licensed.
3. **No vendor promotion in skills.** Scytale is the maintainer and we link to scytale.ai from the README and About sections, but skill content itself must be vendor-neutral.
4. **Accuracy over coverage.** A short, correct skill beats a long, vague one.

## Adding a new framework skill

1. Create `skills/<slug>/` with this structure:
   ```
   skills/<slug>/
   ├── SKILL.md
   ├── references/
   │   ├── <topic-1>.md
   │   └── <topic-2>.md
   └── prompts/
       └── example.md
   ```
2. Author `SKILL.md` using the template below. Keep it under ~200 lines.
3. Write at least 2 reference docs. Each should be focused on one topic (one control family, one template, one process).
4. Add 1 example prompt that demonstrably triggers the skill.
5. Add the skill to the table in `README.md`.
6. Bump `CHANGELOG.md` under `## [Unreleased]`.

### SKILL.md template

```markdown
---
name: <slug>
description: Use when the user asks about <framework> — <3–5 concrete topics>. For <audience>.
---

# <Framework> Skill

You are an expert on <framework> for <audience>.

## When to use
- <bullet>
- <bullet>
- <bullet>

## Core knowledge (load on demand)
- <topic> — see `references/<file>.md`
- <topic> — see `references/<file>.md`

## Working style
1. Clarify scope first.
2. Cite specific control IDs / clauses.
3. Distinguish design vs operating effectiveness where relevant.
4. Flag anything requiring a licensed auditor / lawyer.

## Out of scope
- <out-of-scope> — route to <neighbor skill or professional>
```

### Writing the `description` field

This is the single most important line in the skill. Claude uses it to decide whether to load the skill. Rules:

- Start with "Use when the user asks about…"
- Mention the framework by name and common abbreviations.
- List 3–5 concrete topics (controls, templates, processes) that should trigger the skill.
- State the audience (e.g., "For public-company SOX programs" / "For healthcare covered entities and business associates").
- Target 80–300 characters.

Good: `Use when the user asks about SOC 2 — Trust Services Criteria, Type 1 vs Type 2, evidence collection, gap assessments, or auditor preparation. For SaaS and service organizations.`

Bad: `SOC 2 skill.` (too short, no triggers)
Bad: `The gold standard for modern SaaS compliance — get audit-ready fast!` (marketing, no triggers)

## Style guide

- **Tone:** pragmatic, automation-friendly, outcome-focused. Think "senior compliance engineer writing for another engineer."
- **Cite control IDs precisely** (e.g., `CC6.1`, `A.8.2`, `164.308(a)(1)`).
- **Prefer tables** for control lists, SAQ eligibility, impact-level comparisons.
- **Distinguish design effectiveness vs operating effectiveness** whenever control testing comes up.
- **Always route to a licensed auditor/lawyer** for attestation, signing, or legal advice.
- **Use relative links** (`references/foo.md`), never absolute or external links from inside `SKILL.md` (external links belong in references).

## Before opening a PR

```bash
node scripts/validate-skills.mjs
```

Should print `10/10 skills validated` (plus any you added). Optionally run `npx markdownlint-cli '**/*.md' -c .markdownlint.json` locally.

## PR checklist

- [ ] `SKILL.md` frontmatter has `name` matching the directory and a `description` starting with "Use when"
- [ ] At least 2 reference docs, at least 1 example prompt
- [ ] All relative links resolve
- [ ] Entry added to `README.md` skills table
- [ ] `CHANGELOG.md` updated under `## [Unreleased]`
- [ ] `node scripts/validate-skills.mjs` passes locally

## Reporting issues

Use the issue templates:
- **Bug** — something's broken or wrong (a control ID is outdated, a link is broken, the skill isn't activating when it should)
- **Skill request** — you want a new framework (DORA, CMMC, NIS2, CCPA, TISAX, etc.)

## Security

If you believe you've found a security issue (e.g., a skill that instructs Claude to perform unsafe actions), please follow [SECURITY.md](SECURITY.md) instead of opening a public issue.
