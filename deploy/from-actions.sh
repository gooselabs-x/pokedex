#!/bin/sh
# Запуск на Mac с авторизованным gh. На сервер попадает только образ из сборки main.
set -eu
repo=gooselabs-x/pokedex
sha=$(gh api "repos/$repo/commits/main" --jq .sha)
run=$(gh run list -R "$repo" -w build.yml --branch main --commit "$sha" --status success \
    --json databaseId,event --jq '[.[] | select(.event == "push" or .event == "workflow_dispatch")][0].databaseId // empty')
[ -n "$run" ] || { echo "Для $sha ещё нет успешной сборки main"; exit 1; }
dir=$(mktemp -d)
trap 'rm -rf "$dir"' EXIT
gh run download "$run" -R "$repo" -n "pokedex-$sha" -D "$dir"
ssh goosen "docker load && docker image inspect ghcr.io/$repo:$sha >/dev/null && cd /root/pokedex && git pull -q --ff-only && ./deploy/deploy.sh" < "$dir/pokedex.tar.gz"
