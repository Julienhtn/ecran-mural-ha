# Écran mural

Carte Home Assistant plein écran pour une tablette murale : alarme Alarmo avec pavé de code, caméras, scènes, volets, thermostat, météo 24 h, EDF Tempo, consommations en euros, appel visio, annonces sur le Google Home et écran de veille.

Une seule carte, en JavaScript pur (aucune dépendance). Elle se met à l'échelle d'elle-même pour tenir sur n'importe quel écran (format 16/10 conseillé).

## Installation

1. Home Assistant → **Paramètres → Marketplace → ⋮ → Ajouter grâce à un lien**, coller l'adresse de ce dépôt, type **Dashboard**.
2. Installer **Écran mural**, puis recharger la page (Ctrl+F5).
3. Créer un tableau de bord, une vue en mode **Panneau (1 carte)**, puis coller la configuration ci-dessous dans l'éditeur YAML de la carte.

## Configuration

```yaml
type: custom:ecran-mural-card
alarm: alarm_control_panel.alarmo
weather: weather.maison
outdoor_temperature: sensor.temperature_exterieure   # facultatif
code_length: 4
idle_timeout: 60          # secondes avant l'écran de veille (0 = jamais)
sounds: true
moment: auto              # auto | matin | jour | soir | nuit
layout: auto              # auto (téléphone si largeur < 760 px) | wall | mobile
doors:
  - { entity: binary_sensor.porte_entree_ouverture, name: Entrée }
cameras:
  - { entity: camera.sonnette, name: Sonnette, sub: Entrée }
  - { entity: camera.exterieur, name: Extérieur, sub: Jardin }
doorbell_camera: camera.sonnette   # plein écran automatique quand on sonne (Netatmo)
scenes:
  - { name: Tout allumer, sub: Rez-de-chaussée, icon: bulb, service: light.turn_on, target: light.rez_de_chaussee }
  - { name: Soirée, sub: Ambiance, icon: moon, service: scene.turn_on, target: scene.rez_de_chaussee_soiree }
  - { name: Tout éteindre, sub: Rez-de-chaussée, icon: power, service: light.turn_off, target: light.rez_de_chaussee }
covers:
  - { name: Jardin, entities: [cover.volet_1, cover.volet_2] }
thermostat: { entity: climate.netatmo, name: Thermostat }
tempo: { today: sensor.rte_tempo_couleur_actuelle, tomorrow: sensor.rte_tempo_prochaine_couleur }
energy:
  - { name: Électricité, kind: elec, statistic: sensor.linky_energie, price: 0.1952 }
  - { name: Gaz, kind: gas, source: gazpar, entity: sensor.gazpar, price: 0.11 }   # lit l'historique GRDF directement
  - { name: Eau, kind: water, statistic: sensor.ileo_index_mode_ghost, scale: 0.001, unit: m³, price: 4.2 }   # scale : litres → m³
call:
  room: https://vdo.ninja/?room=ma-salle-secrete-a-changer   # VDO.Ninja : sans compte, caméra + micro auto (Jitsi accepté aussi)
  name: Maison
  targets:
    - { name: Julien, notify: notify.mobile_app_iphone_de_julien, color: "#F2B544" }
    - { name: Julie, notify: notify.mobile_app_iphone_de_julie, color: "#8B9CFF" }
```

Les blocs non configurés ou indisponibles affichent « non connecté » au lieu de casser la page.

- **Volets** : boutons sans retour d'état (haut = ouvrir, bas = fermer) ; un groupe peut piloter plusieurs volets.
- **Consommations** : lues dans les statistiques long terme (les mêmes que le tableau Énergie). `price` en € par kWh ou par m³ ; sans prix, la carte affiche le volume.
- **Visio** : chaque iPhone reçoit une notification qui ouvre la salle ; la tablette rejoint la même salle.
- **Appeler la tablette** : depuis l'appli Home Assistant (téléphone), la liste « Qui appeler ? » propose aussi **Tablette**. La tablette sonne et affiche « Décrocher / Refuser » ; sans réponse au bout de `ring_seconds` (45 s), l'appel s'arrête. Le bouton apparaît dès que l'assistant `input_text.ecran_mural_signal` existe (texte, longueur max 255). Il sert aussi de canal entre les deux appareils, ce qui marche même si la tablette n'est pas administrateur. La tablette est reconnue à son utilisateur Home Assistant dont le nom contient « tablette ». Sur le téléphone, son propre iPhone disparaît de la liste. Options :

```yaml
call:
  tablet:                 # ou « tablet: false » pour masquer le bouton
    name: Tablette
    screen: switch.entree_tablette_ecran   # facultatif : écran Fully allumé avant de sonner (détecté seul si le nom contient « tablette » et « ecran »)
  auto_answer: false      # true : la tablette décroche toute seule (interphone)
  external: false         # true : la visio s'ouvre dans une fenêtre à part au lieu d'être intégrée
```

- **Annonce** : le bouton haut-parleur, à côté de la caméra, ouvre « Que dire ? ». On écrit un message, ou on touche un message tout prêt, et le Google Home le lit à voix haute (`tts.speak`). Sans réglage, la carte prend les enceintes dont le nom contient Google, Home Mini, Nest, Mini ou Enceinte, et la voix Home Assistant Cloud (sinon Google Traduction). Sans enceinte trouvée, le bouton n'apparaît pas. Options :

```yaml
announce:                 # ou « announce: false » pour masquer le bouton
  media_player:           # une ou plusieurs enceintes ; avec plusieurs, on choisit au moment d'envoyer
    - media_player.home_mini_salon
    - { entity: media_player.nest_cuisine, name: Cuisine }
  tts: tts.home_assistant_cloud   # voix utilisée (ou « service: tts.google_translate_say » pour l'ancien service)
  language: fr-FR         # facultatif
  voice: DeniseNeural     # facultatif (voix Home Assistant Cloud)
  volume: 0.6             # facultatif : volume réglé juste avant le message
  prefix: "Message de la tablette :"   # facultatif
  messages: [À table !, On part dans cinq minutes, Le repas est prêt]
```

## Tablette (Fully Kiosk)

URL de démarrage : `http://IP_DE_HOME_ASSISTANT/ecran-mural/0?kiosk` (avec l'intégration kiosk-mode pour masquer l'en-tête), écran toujours allumé, réveil par la caméra frontale si souhaité.

Licence MIT.
