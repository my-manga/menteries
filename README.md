# Menteries

Jeu de soirée en français : une question bizarre mais vraie, chacun invente une fausse réponse, tout le monde vote pour trouver la vraie.

- **Un seul téléphone** : on se passe le cell, 2 à 8 joueurs.
- **Tout sur les cells** : un joueur crée la partie sur son cell et joue aussi; les autres rejoignent avec le code. Pas besoin de télé.
- **Écran télé + cells** : l'écran principal crée une partie et affiche un code (et un code QR). Chaque joueur ouvre le site sur son cell et rejoint avec le code, sans compte.

## Catégories

- **Entre adultes** (par défaut).
- **P'tits tannants** : pour jouer avec des enfants de 8 à 12 ans. Mots simples, rien de sexuel, d'alcool, de drogue, de violence ou de morbide.

L'appareil qui tient la partie se souvient des questions déjà jouées : les nouvelles passent en premier, puis les plus anciennes reviennent. Une question commune aux deux catégories compte comme déjà vue dans les deux. Si le navigateur bloque le stockage, le jeu marche quand même.

## Installer comme une app

Le site s'installe sur l'écran d'accueil (Android : menu ⋮ > Installer l'application ou Ajouter à l'écran d'accueil; iPhone : Safari > Partager > Sur l'écran d'accueil). Il s'ouvre en plein écran. Une copie est gardée pour ouvrir le jeu sans Internet en mode un seul téléphone; en ligne, la dernière version est toujours chargée.

## Technique

Les cells communiquent avec l'écran principal par des serveurs de messages publics et gratuits (MQTT : Eclipse, HiveMQ et EMQX), ce qui marche aussi sur le réseau cellulaire. Les noms et les réponses passent par ces serveurs; rien n'est conservé.

Les sources qui confirment les questions ajoutées en décembre 2026 sont dans `sources.json`.

Bibliothèques incluses dans `lib/` : MQTT.js 5.17.0 (MIT) et qrcode-generator 1.4.4 (MIT).
