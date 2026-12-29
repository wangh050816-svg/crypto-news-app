#!/usr/bin/env bash
# 下載理工威森「5 個剪輯 skill 學員包」並裝進專案的 .claude/skills/（不進 git：學員包沒有標授權，不轉散布）
# 來源：https://wilson-men.tw/claude-video-editing-skills/
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"; TMP="$(mktemp -d)"
curl -fsSL -o "$TMP/kit.zip" https://wilson-men.tw/wp-content/uploads/2026/12/edit-skills-kit-v2.zip
unzip -q "$TMP/kit.zip" -d "$TMP/x"; K="$(find "$TMP/x" -maxdepth 1 -mindepth 1 -type d | head -1)"
for s in best-take style-copy wai; do rm -rf "$ROOT/.claude/skills/$s"; cp -r "$K/$s" "$ROOT/.claude/skills/$s"; done
mkdir -p "$ROOT/.claude/skills/wilson-kit-extras"; cp "$K"/*.html "$K/README.md" "$ROOT/.claude/skills/wilson-kit-extras/"
rm -rf "$TMP"; echo "已安裝：best-take、style-copy、wai（重開 Claude Code 生效）"
