#!/usr/bin/env bash
set -euo pipefail

REPO_NAME="Proj_Mgt"
ROOT="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT"

if ! command -v gh >/dev/null 2>&1 || ! command -v git >/dev/null 2>&1; then
  echo "Both Git and GitHub CLI (gh) are required." >&2
  exit 1
fi
gh auth status >/dev/null
OWNER="$(gh api user --jq .login)"
REPO_SLUG="$OWNER/$REPO_NAME"

if [ ! -d .git ]; then
  git init --initial-branch=main
fi
if [ "$(git branch --show-current)" != "main" ]; then
  git branch -M main
fi

if ! git config user.name >/dev/null; then
  git config user.name "$OWNER"
fi
if ! git config user.email >/dev/null; then
  git config user.email "$OWNER@users.noreply.github.com"
fi

git add index.html app.js styles.css git.sh
if ! git diff --cached --quiet; then
  git -c user.name="$(git config user.name)" \
    -c user.email="$(git config user.email)" \
    commit -m "Build ProjQuest INF 410 revision site" \
    -m "Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>"
fi

if gh repo view "$REPO_SLUG" >/dev/null 2>&1; then
  REMOTE_URL="$(git remote get-url origin 2>/dev/null || true)"
  if [ -z "$REMOTE_URL" ]; then
    git remote add origin "https://github.com/$REPO_SLUG.git"
  elif [[ "$REMOTE_URL" != *"$REPO_SLUG"* ]]; then
    echo "The existing origin ($REMOTE_URL) does not match $REPO_SLUG; refusing to replace it." >&2
    exit 1
  fi
else
  gh repo create "$REPO_SLUG" --public --source="$ROOT" --remote=origin
fi

git push --set-upstream origin main

if gh api "repos/$REPO_SLUG/pages" >/dev/null 2>&1; then
  gh api --method PUT "repos/$REPO_SLUG/pages" \
    -f 'source[branch]=main' -f 'source[path]=/' >/dev/null
else
  gh api --method POST "repos/$REPO_SLUG/pages" \
    -f 'source[branch]=main' -f 'source[path]=/' >/dev/null
fi

SITE_URL="$(gh api "repos/$REPO_SLUG/pages" --jq .html_url)"
printf 'Pushed %s and configured GitHub Pages: %s\n' "$REPO_SLUG" "$SITE_URL"
