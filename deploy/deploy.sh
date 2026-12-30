#!/bin/sh
# Выкладка на goosen: берёт образ последнего коммита main (его собирает GitHub Actions) и перезапускает сайт.
# Новая версия не поднялась: возвращает ту, что работала.
# Запуск: ssh goosen /root/pokedex/deploy/deploy.sh. Вернуть прошлую версию руками: TAG=<коммит> /root/pokedex/deploy/deploy.sh
set -e
cd "$(dirname "$0")/.."
git pull -q --ff-only
export TAG="${TAG:-$(git rev-parse HEAD)}"
repo=ghcr.io/gooselabs-x/pokedex
export IMAGE_REPO="$repo"
before=$(docker inspect -f '{{.Config.Image}}' pokedex 2>/dev/null || true)

# Сразу после пуша образ ещё собирается: ждём до пяти минут
i=0
until docker image inspect "$repo:$TAG" >/dev/null 2>&1 || error=$(docker pull -q "$repo:$TAG" 2>&1 >/dev/null); do
	case "$error" in
		*denied*|*unauthorized*) echo "Скачивание из GHCR закрыто. Запустите deploy/from-actions.sh на Mac."; exit 1 ;;
	esac
	i=$((i + 1))
	[ "$i" -lt 60 ] || { echo "Образ $repo:$TAG не скачался: $error"; echo "Сборка: gh run list -R gooselabs-x/pokedex"; exit 1; }
	sleep 5
done

up() { docker compose -f deploy/compose.yml up -d --wait --wait-timeout 60; }
if ! up; then
	docker logs --tail 40 pokedex || true
	case "$before" in
		"$repo":*|ghcr.io/goosen-x/pokedex:*) IMAGE_REPO="${before%:*}"; TAG="${before##*:}"; echo "$repo не поднялся, возвращаю $TAG"; up ;;
		*) echo "$repo не поднялся, прошлой версии нет" ;;
	esac
	exit 1
fi

# Для отката руками остаются три последних образа
docker images "$repo" --format '{{.Tag}}' | tail -n +4 | xargs -r -I{} docker rmi "$repo:{}" >/dev/null 2>&1 || true
docker image prune -f >/dev/null
echo "Выложен $TAG"
