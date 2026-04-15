# Security Policy

## Reporting a vulnerability

If you discover a security issue in this repo — for example, a skill that instructs Claude to perform unsafe actions, exfiltrate data, or bypass safety checks — **please do not open a public issue.**

Email `security@scytale.ai` with:

- A description of the issue
- Steps to reproduce (the exact prompt + expected vs actual Claude behavior)
- Which skill(s) are affected
- Your assessment of the impact

We'll acknowledge receipt within 3 business days and work with you on a fix and coordinated disclosure.

## Scope

This repo contains markdown documents that Claude Code loads as context. The realistic security surface is:

- **Prompt injection in skill content** — a skill that (intentionally or by accident) instructs Claude to perform harmful actions, ignore safety rules, or exfiltrate data.
- **Unsafe shell commands in examples** — example prompts or reference docs that suggest destructive commands without adequate warning.
- **Supply-chain in scripts** — `scripts/install.sh` or `scripts/validate-skills.mjs` misbehaving.

## Out of scope

- General Claude Code platform issues — report those to Anthropic.
- Framework interpretation disputes (e.g., "your SOC 2 reference is wrong") — open a normal issue or PR.
