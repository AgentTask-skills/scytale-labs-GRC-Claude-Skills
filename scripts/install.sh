#!/usr/bin/env bash
# Install Scytale GRC skills into ~/.claude/skills/ via symlinks.
# Usage:
#   ./scripts/install.sh              # install missing skills, skip existing
#   ./scripts/install.sh --dry-run    # print what would happen, make no changes
#   ./scripts/install.sh --force      # overwrite existing symlinks (never touches non-symlinks)

set -euo pipefail

DRY_RUN=0
FORCE=0
for arg in "$@"; do
  case "$arg" in
    --dry-run) DRY_RUN=1 ;;
    --force)   FORCE=1 ;;
    -h|--help)
      echo "usage: $0 [--dry-run] [--force]"
      exit 0
      ;;
    *)
      echo "unknown arg: $arg" >&2
      exit 2
      ;;
  esac
done

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SRC_DIR="$REPO_ROOT/skills"
DST_DIR="$HOME/.claude/skills"

if [[ ! -d "$SRC_DIR" ]]; then
  echo "skills/ not found at $SRC_DIR" >&2
  exit 1
fi

mkdir -p "$DST_DIR"

installed=0
skipped=0
overwrote=0

for skill_path in "$SRC_DIR"/*/; do
  slug="$(basename "$skill_path")"
  dst="$DST_DIR/$slug"

  if [[ -e "$dst" || -L "$dst" ]]; then
    if [[ -L "$dst" ]]; then
      existing_target="$(readlink "$dst")"
      if [[ "$existing_target" == "$skill_path" || "$existing_target" == "${skill_path%/}" ]]; then
        echo "= $slug (already installed)"
        ((skipped+=1))
        continue
      fi
      if [[ $FORCE -eq 1 ]]; then
        if [[ $DRY_RUN -eq 1 ]]; then
          echo "~ $slug (would overwrite symlink pointing to $existing_target)"
        else
          rm "$dst"
          ln -s "${skill_path%/}" "$dst"
          echo "~ $slug (overwrote)"
          ((overwrote+=1))
        fi
      else
        echo "! $slug (symlink exists → $existing_target; re-run with --force to replace)"
        ((skipped+=1))
      fi
    else
      echo "! $slug (real file/dir exists at $dst; refusing to touch non-symlink)"
      ((skipped+=1))
    fi
  else
    if [[ $DRY_RUN -eq 1 ]]; then
      echo "+ $slug (would link $skill_path → $dst)"
    else
      ln -s "${skill_path%/}" "$dst"
      echo "+ $slug (installed)"
      ((installed+=1))
    fi
  fi
done

echo
if [[ $DRY_RUN -eq 1 ]]; then
  echo "dry run complete (no changes made)"
else
  echo "done: $installed installed, $overwrote overwritten, $skipped skipped"
  echo "skills available at: $DST_DIR"
fi
