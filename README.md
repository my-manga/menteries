# Menteries

Jeu de soirée en français : une question bizarre mais vraie, chacun invente une fausse réponse, tout le monde vote pour trouver la vraie.

- **Un seul téléphone** : on se passe le cell, 3 à 8 joueurs.
- **Écran télé + cells** : l'écran principal crée une partie et affiche un code (et un code QR). Chaque joueur ouvre le site sur son cell et rejoint avec le code, sans compte.

Les cells se connectent directement à l'écran principal (WebRTC, via le serveur de mise en relation gratuit de PeerJS). Rien n'est stocké.

Bibliothèques incluses dans `lib/` : PeerJS 1.5.5 (MIT) et qrcode-generator 1.4.4 (MIT).
