# Changelog

All notable changes to this project are documented here. Format based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); this project adheres to [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.1.0] — 2026-04-15

### Added
- Initial release with 10 Claude Code skills for GRC frameworks:
  - `soc-2`, `iso-27001`, `iso-42001`, `gdpr`, `hipaa`, `pci-dss`, `sox-itgc`, `nist-csf`, `fedramp`, `tsa-cybersecurity`
- Zero-dependency skill validator (`scripts/validate-skills.mjs`)
- Safe installer with `--dry-run` and `--force` flags (`scripts/install.sh`)
- CI workflow running markdownlint + validator on every PR
- Issue and PR templates
- Benchmark harness stub under `eval/` (published results arrive in v0.2)
