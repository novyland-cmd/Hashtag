# Validation — 29 novembre 2026

## Tests automatisés du moteur

Commande : `node tests/logic.cjs`. **11 tests réussis** sur le fichier livré ; vérification de syntaxe `node --check script.js` réussie.

1. 75 hashtags uniques.
2. Minimum de trois joueurs et limite de huit.
3. Refus d’arrivée tardive, reconnexion avec secret, refus de faux secret.
4. Majorité relative, attribution des points et révélation idempotente.
5. Égalité en tête et manche sans vote : zéro point.
6. Égalité à 5 puis à 6 points, poursuite, puis victoire d’un seul meneur et blocage de la manche suivante.
7. Modification d’un vote, rejet des valeurs invalides, des joueurs inconnus ou déconnectés et des votes d’anciennes manches.
8. Vues filtrées : aucun vote adverse, aucun secret ni paquet avant révélation ; votes publics ensuite.
9. Révélation selon les joueurs connectés ; conservation d’un vote déjà reçu après départ.
10. Images sans répétition dans chaque paquet de 31, sur plusieurs cycles.
11. Hashtags sans doublon dans les manches ni répétition à l’intérieur d’un paquet de 75, y compris aux frontières de paquets, sur 50 séries de 100 manches.

## Essais réels dans le navigateur

Application servie en HTTP local. Bibliothèque PeerJS 1.5.4 réellement chargée depuis le CDN, service de signalisation public et vraies connexions WebRTC entre trois onglets indépendants sur un seul ordinateur, sans simulation du transport.

Résultats observés :

- Salon créé, numéro à quatre chiffres, démarrage désactivé avec un puis deux joueurs, activé avec trois.
- Paramètre `?p=` correctement prérempli ; Bob et Chloé rejoignent le salon d’Alice.
- Même image et six mêmes hashtags sur les trois clients, commandes de l’hôte absentes chez les invités.
- Choix des autres joueurs non affichés avant révélation ; seuls les indicateurs de vote apparaissent.
- Vote de Bob changé du choix 1 au choix 2 avant le dernier vote.
- Dernier vote de Chloé : révélation automatique. Alice et Chloé gagnent 1 point ; Bob reste à zéro. Noms et barres correspondent aux votes.
- Rechargement de Bob, bouton « Retrouver la partie », retour au même emplacement sans doublon, conservation du vote et du score.
- Nouvelle manche : nouvelle image, six nouveaux choix, anciens votes effacés.
- Un quatrième onglet tente de rejoindre : message « Partie déjà commencée ».
- Révélation manuelle sans aucun vote : aucun point attribué.
- Contrôle visuel du salon, du vote et de la révélation. Mise en page sur une colonne observée à une largeur effective de 622 px ; pas de débordement horizontal à cette largeur. La demande d’émulation à 390 px n’a pas été appliquée par le navigateur de test ; ne pas considérer le format 390 px comme vérifié.
- Aucune erreur console sur l’hôte lors de cette séquence.

Après ces essais, des corrections ciblées ont évité les annonces de statut identiques, les rafraîchissements inutiles de toute la page à chaque battement et les interférences de tentatives de connexion anciennes. Les tests automatisés ont ensuite tous été relancés avec succès. Voir le contrôle final complémentaire ci-dessous.

## Ce qui reste à tester sur les appareils visés

- Deux ou trois téléphones physiques, Safari iOS et Chrome Android, Wi-Fi puis réseau cellulaire et réseaux séparés.
- Veille réelle du système et retour après plusieurs minutes ; les politiques mobiles peuvent fermer l’hôte.
- Perte complète du réseau, réseaux empêchant WebRTC, délais réels de détection et retour après ces pertes.
- Collision réelle d’identifiant public, salle pleine via huit connexions réelles, service PeerJS en panne.
- Bouton de partage natif et permissions presse-papiers sur téléphone.
- Fin de partie et revanche par parcours navigateur complet : règles de victoire vérifiées par le moteur, mais parcours complet non exécuté manuellement.
- Audit avec lecteur d’écran, thème sombre et grand zoom ; aucun audit de conformité complet n’a été effectué.

Aucun test entre plusieurs réseaux physiques n’est revendiqué. La réussite entre onglets prouve le transport réel sur cet ordinateur, pas la compatibilité de tous les réseaux.

## Contrôle final complémentaire

Après rechargement des trois onglets sur les fichiers finaux : nouvelle création de salon, trois jointures et lancement réussis. Trois votes distincts ont déclenché la révélation automatique d’une égalité 1–1–1, avec zéro point pour tous. Le rafraîchissement de l’hôte a également confirmé la limite documentée : retour à l’accueil, ancienne partie non restaurée.


## Intégration des images fournies

L’archive `Images.zip` contient exactement 31 JPEG exploitables, numérotés de `unnamed-2.jpg` à `unnamed-32.jpg`, ainsi qu’un PDF supplémentaire et des fichiers techniques macOS. Les 31 JPEG ont remplacé les illustrations géométriques provisoires, avec renommage numérique et sans modification des données.

Vérifications effectuées : décodage des 31 fichiers, inspection visuelle d’une planche de contact, présence des 31 noms attendus, absence de doublons binaires, identité SHA-256 entre chaque JPEG source et son fichier livré, cohérence du bandeau et de la documentation, intégrité de l’archive finale. Les images aux proportions différentes sont conservées et le style existant `object-fit: contain` évite leur recadrage.

Le code du jeu et les styles n’ont pas été modifiés lors de cette intégration ; les résultats fonctionnels ci-dessus concernent la version précédemment testée. Aucune nouvelle session multijoueur n’a été exécutée pour ce remplacement des fichiers image.
