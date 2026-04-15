# Changelog

All notable changes to this project are documented here. Format based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); this project adheres to [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.1.1] — 2026-04-15

### Changed
- Added `when_to_use` frontmatter field to all 10 skills for stronger auto-activation signals (aligns with current Claude Code skills spec).
- Renamed per-skill `prompts/` directory to `examples/` to match Anthropic's documented convention.
- README now links to the live Anthropic skills docs (`code.claude.com/docs/en/skills`) and notes alignment with the [Agent Skills open standard](https://agentskills.io).

## [0.1.0] — 2026-04-15

### Added
- Initial release with 10 Claude Code skills for GRC frameworks:
  - `soc-2`, `iso-27001`, `iso-42001`, `gdpr`, `hipaa`, `pci-dss`, `sox-itgc`, `nist-csf`, `fedramp`, `tsa-cybersecurity`
- Zero-dependency skill validator (`scripts/validate-skills.mjs`)
- Safe installer with `--dry-run` and `--force` flags (`scripts/install.sh`)
- Issue and PR templates
- Benchmark harness stub under `eval/` (published results arrive in v0.2)
