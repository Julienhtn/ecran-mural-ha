#!/bin/bash
# Relie un Proxmox supplémentaire au tableau de bord.
# À lancer dans le Shell du Proxmox À AJOUTER (pas celui qui héberge le conteneur « tableau ») :
#   bash -c "$(curl -fsSL https://raw.githubusercontent.com/Julienhtn/ecran-mural-ha/main/tableau/jeton.sh)"
# Crée un utilisateur en lecture seule (tableau@pve, rôle PVEAuditor) avec un jeton, puis affiche la commande
# à coller dans le Shell du Proxmox qui héberge le tableau de bord. N=3 pour un troisième serveur, etc.
set -euo pipefail
N=${N:-2}
DEPOT=https://raw.githubusercontent.com/Julienhtn/ecran-mural-ha/main/tableau
IP=$(hostname -I | awk '{print $1}')

pveum user add tableau@pve --comment "Tableau de bord (lecture seule)" 2>/dev/null || true
pveum acl modify / --users tableau@pve --roles PVEAuditor
pveum user token remove tableau@pve "lecture$N" 2>/dev/null || true
SECRET=$(pveum user token add tableau@pve "lecture$N" --privsep 0 --output-format json | python3 -c 'import json,sys; print(json.load(sys.stdin)["value"])')

echo
echo "Jeton de lecture créé sur $(hostname) ($IP)."
echo "Collez maintenant cette commande dans le Shell du Proxmox qui héberge le tableau de bord :"
echo
echo "PVE${N}_URL=https://$IP:8006 PVE${N}_TOKEN='tableau@pve!lecture$N=$SECRET' bash -c \"\$(curl -fsSL '$DEPOT/maj.sh?$(date +%s)')\""
echo
