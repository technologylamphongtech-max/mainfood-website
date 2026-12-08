#!/usr/bin/env bash
# Đưa bản mới nhất (đã commit) lên VPS mainfood.vn.
# Chạy trong Git Bash:  bash deploy.sh
# Cần khoá SSH ~/.ssh/mainfood_vps và mục "Host mainfood-vps" trong ~/.ssh/config.
set -euo pipefail
cd "$(dirname "$0")"

if [ -n "$(git status --porcelain)" ]; then
  echo "Còn thay đổi chưa commit. Hãy commit trước (git add -A; git commit -m \"...\")." >&2
  exit 1
fi

TS=$(date +%Y%m%d%H%M%S)
echo "Đang tải bản $(git rev-parse --short HEAD) lên VPS..."
git archive --format=tar HEAD -- . ':!HUONG-DAN.md' ':!.gitignore' ':!deploy.sh' |
  ssh -o BatchMode=yes mainfood-vps "set -e
    R=/srv/mainfood.vn/releases/$TS
    mkdir -p \$R && tar -x -C \$R
    chown -R www-data:www-data \$R
    ln -sfn \$R /srv/mainfood.vn/current
    cd /srv/mainfood.vn/releases && ls -1 | sort | head -n -5 | xargs -r rm -rf"
echo "Xong: https://mainfood.vn"
