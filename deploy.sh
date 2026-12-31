#!/usr/bin/env bash
# Exécuté sur le VPS par la pipeline GitHub Actions (.github/workflows/deploy.yml),
# une fois l'image chargée et les fichiers envoyés par rsync. Peut aussi être lancé à la main : ./deploy.sh
set -euo pipefail

cd "$(dirname "$0")"

# L'image codelsior-fr:latest a été chargée par la pipeline : pas de build sur le VPS.
docker compose -f docker-compose-prod.yml up -d --remove-orphans
docker image prune -f

# Le conteneur n'écoute pas sur un port de l'hôte. Traefik joint codelsior-fr:80.
for i in $(seq 1 30); do
  if docker exec codelsior-fr wget -q -O /dev/null http://127.0.0.1/; then
    echo "Déploiement OK"
    exit 0
  fi
  sleep 2
done

echo "Le site ne répond pas après le déploiement" >&2
docker compose -f docker-compose-prod.yml logs --tail=50 web >&2
exit 1
