# Menteries

Jeu de soirée en français : une question bizarre mais vraie, chacun invente une fausse réponse, tout le monde vote pour trouver la vraie.

- **Un seul téléphone** : on se passe le cell, 2 à 8 joueurs.
- **Tout sur les cells** : un joueur crée la partie sur son cell et joue aussi; les autres rejoignent avec le code. Pas besoin de télé.
- **Écran télé + cells** : l'écran principal crée une partie et affiche un code (et un code QR). Chaque joueur ouvre le site sur son cell et rejoint avec le code, sans compte.

Les cells communiquent avec l'écran principal par des serveurs de messages publics et gratuits (MQTT : Eclipse, HiveMQ et EMQX), ce qui marche aussi sur le réseau cellulaire. Les noms et les réponses passent par ces serveurs; rien n'est conservé.

Bibliothèques incluses dans `lib/` : MQTT.js 5.17.0 (MIT) et qrcode-generator 1.4.4 (MIT).
