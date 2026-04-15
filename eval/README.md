# Eval

A tiny harness for measuring how reliably Claude picks the right skill from a user prompt, and how accurately it answers once the skill is loaded.

**Status:** stub. We ship the harness in v0.1.0 and will publish real numbers in v0.2.0 once the case set is robust enough to quote honestly.

## Structure

- `cases.jsonl` — one JSON object per line. Each case has:
  - `prompt` — the user message
  - `expected_skill` — slug the right skill should be (e.g., `"soc-2"`)
  - `expected_contains` — substrings the answer should contain (control IDs, template names)
- `run.mjs` — reads `cases.jsonl`, prints a summary. Actual Claude calls wired in v0.2.

## Running

```bash
node eval/run.mjs
```

## Contributing cases

Add good cases via PR — especially ambiguous prompts that span multiple frameworks (e.g., "healthcare SaaS doing SOC 2 and HIPAA"). The harder the case set, the more trustworthy the numbers.
