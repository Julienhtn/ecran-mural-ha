#!/bin/bash
# Mise à jour du tableau de bord (conteneur 120) — à lancer sur l'hôte Proxmox qui héberge ce conteneur.
# Garde config.env (jetons) et services.json (la liste des services, propre à chaque maison : elle n'est pas dans le dépôt).
# Si le conteneur n'a pas encore de services.json, le modèle services.exemple.json est installé à sa place.
# Pour relier un Proxmox supplémentaire, passer son adresse et son jeton (commande affichée par jeton.sh) :
#   PVE2_URL=https://192.168.86.9:8006 PVE2_TOKEN='tableau@pve!lecture2=…' bash -c "$(curl -fsSL …/maj.sh)"
set -euo pipefail
CTID=${CTID:-120}
DEPOT=https://raw.githubusercontent.com/Julienhtn/ecran-mural-ha/main/tableau
FICHIERS="serveur.py index.html"
TMP=$(mktemp -d)
for f in $FICHIERS; do curl -fsSL "$DEPOT/$f?$(date +%s)" -o "$TMP/$f"; pct push "$CTID" "$TMP/$f" "/opt/tableau/$f"; done
if ! pct exec "$CTID" -- test -f /opt/tableau/services.json; then
  curl -fsSL "$DEPOT/services.exemple.json?$(date +%s)" -o "$TMP/services.json"
  pct push "$CTID" "$TMP/services.json" /opt/tableau/services.json
  echo "services.json absent : modèle installé, à adapter dans /opt/tableau/services.json"
fi

# Proxmox supplémentaires : PVE2_URL / PVE2_TOKEN (jusqu'à PVE9) ajoutés ou remplacés dans config.env.
pct pull "$CTID" /opt/tableau/config.env "$TMP/config.env"
AJOUT=""
for i in 2 3 4 5 6 7 8 9; do
  u="PVE${i}_URL"; t="PVE${i}_TOKEN"
  if [ -n "${!u:-}" ] && [ -n "${!t:-}" ]; then
    sed -i "/^PVE${i}_/d" "$TMP/config.env"
    [ -z "$(tail -c1 "$TMP/config.env")" ] || echo >> "$TMP/config.env"
    printf '%s=%s\n%s=%s\n' "$u" "${!u}" "$t" "${!t}" >> "$TMP/config.env"
    AJOUT="$AJOUT ${!u}"
  fi
done
[ -z "$AJOUT" ] || pct push "$CTID" "$TMP/config.env" /opt/tableau/config.env --perms 600
rm -rf "$TMP"
pct exec "$CTID" -- systemctl restart tableau
echo "Tableau de bord mis à jour.${AJOUT:+ Proxmox relié :$AJOUT}"
