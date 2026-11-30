# #DisLeEnHashtag

Application en français, HTML/CSS/JavaScript vanille sans compilation, pour 3 à 8 joueurs. Jeu de Yvon Landry · NovyLand Games.

## État des contenus

**Les 31 images fournies dans `Images.zip` sont maintenant intégrées. Les 75 hashtags originaux restent manquants.**

- Les 31 JPEG de l’archive, `unnamed-2.jpg` à `unnamed-32.jpg`, remplacent toutes les images provisoires. Ils ont été copiés sans modification ni recompression, dans l’ordre numérique, sous les noms `images/image-01.jpg` à `images/image-31.jpg`. Le premier fichier source porte le numéro 2 ; aucun fichier n’est manquant par rapport aux 31 images attendues.
- `images/provenance.json` donne la correspondance exacte, les dimensions et l’empreinte SHA-256 de chaque fichier.
- Le PDF supplémentaire `unnamed-32.pdf` et les fichiers techniques `__MACOSX` ne sont pas utilisés par l’application. Les JPEG suffisent aux 31 cartes ; l’archive source reste inchangée.
- `HASHTAGS`, tout en haut de `script.js`, contient toujours 75 propositions provisoires uniques, sans prétention de reproduire la liste originale.
- Le bandeau de l’application a été actualisé : il confirme l’intégration des images et signale uniquement les hashtags provisoires.

Pour intégrer les hashtags originaux autorisés, remplacer les 75 entrées du tableau puis adapter le bandeau de `index.html` et le commentaire en tête de `script.js`.

## GitHub Pages

1. Déposer **le contenu de ce dossier**, dont `index.html`, `style.css`, `script.js` et `images/`, à la racine du dépôt.
2. Dans Settings → Pages, publier la branche et le dossier contenant ces fichiers.
3. Ouvrir l’URL HTTPS générée. Aucun build, compte applicatif, clé API ou installation npm n’est nécessaire.
4. L’hôte entre son nom, crée le salon, puis partage son lien ou son numéro. Les autres joueurs ouvrent la même application et rejoignent. Le lancement exige 3 joueurs connectés.

Les chemins relatifs fonctionnent aussi quand Pages héberge l’application dans un sous-dossier de dépôt. Les dossiers `tests/` et ce document sont facultatifs pour l’hébergement.

Pour essayer localement depuis ce dossier : `python3 -m http.server 8000`, puis ouvrir http://localhost:8000. Un fichier ouvert en `file://` n’est pas la méthode de test recommandée. Pour des téléphones distants, préférer l’URL HTTPS Pages.

## Réseau et confidentialité

PeerJS **1.5.4** est chargé depuis `https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js`. L’identifiant hôte est `novyland-dlh-` suivi d’un nombre de 1000 à 9999. Une collision déclenche une nouvelle tentative, jusqu’à 20 réessais. L’hôte seul traite les actions, tire les cartes, calcule les scores et change les phases.

Chaque joueur reçoit une vue créée par une liste blanche. Avant révélation, elle contient les noms, scores, présences, indicateurs « a voté » et **son propre vote uniquement**. Les votes adverses, les secrets d’identité et les paquets ne sont jamais transmis dans cette vue. Les messages d’un joueur ne peuvent ni révéler une manche ni modifier les scores. Les votes sont validés par connexion authentifiée, numéro de manche et choix entier de 0 à 5. Les noms sont limités à 24 caractères et affichés avec `textContent`, sans insertion HTML.

L’hôte, en tant qu’autorité sur son propre appareil, détient nécessairement les votes et peut inspecter sa mémoire. La confidentialité protège les joueurs entre eux, pas contre un hôte qui modifie le code ou ouvre ses outils de développement. Un numéro à quatre chiffres facilite la jointure ; il ne constitue pas un contrôle d’accès privé. Ne pas utiliser de noms sensibles.

« Sans serveur » signifie **sans serveur de jeu à déployer**. Internet, le CDN et le service public de signalisation PeerJS restent nécessaires ; Google Fonts est facultatif avec repli système. PeerJS établit les connexions WebRTC via sa signalisation : https://peerjs.com/client/getting-started . Certains réseaux, VPN ou NAT peuvent empêcher les connexions directes. Aucun service TURN dédié ni garantie de disponibilité du service public ne sont fournis.

## Reconnexion et présence

- Un identifiant de joueur et un secret aléatoire sont enregistrés dans `sessionStorage` pour cet onglet. Le secret n’est communiqué qu’à l’hôte lors de la jointure ; il n’apparaît jamais dans les vues publiques.
- Après veille, perte de liaison ou retour sur l’onglet : tentatives automatiques de reconnexion. Un joueur connu peut reprendre sa place après le lancement, uniquement avec son secret d’origine. Sa connexion précédente est remplacée.
- Après rechargement d’un **joueur**, cliquer sur « Retrouver la partie » ou rejoindre le même numéro dans le même onglet. Son score et son vote validé sont récupérés auprès de l’hôte.
- Battements toutes les 4 secondes ; un joueur silencieux est marqué déconnecté au-delà de 20 secondes environ. Une fermeture détectée peut être traitée plus tôt. L’absence de réponse de l’hôte provoque aussi de nouvelles tentatives.
- Les places restent réservées aux joueurs inscrits, même déconnectés. Aucun nouveau joueur n’entre après lancement ; aucune expulsion n’est prévue.
- **L’hôte doit garder sa page ouverte et son téléphone éveillé.** Aucun transfert d’hôte, stockage persistant de partie ou rétablissement après fermeture/rechargement de l’hôte n’est fourni. Une veille de l’hôte suspend le jeu ; à son retour, les clients tentent de se reconnecter si sa page existe encore. Les navigateurs mobiles peuvent détruire une page en arrière-plan : la partie est alors perdue.
- Si `sessionStorage` est bloqué ou effacé, l’identité ne survit pas au rechargement. Un nouvel onglet ne garantit pas de retrouver son identité.

## Décisions de règles

- Majorité **relative** : un seul hashtag ayant strictement plus de voix que tous les autres gagne. Une égalité au maximum donne zéro point à tous ; zéro vote donne aussi zéro point.
- Les votes peuvent être modifiés et validés jusqu’au traitement de la révélation par l’hôte. Le dernier vote validé reçu fait foi. Dès que tous les joueurs connectés ont voté, révélation automatique : le dernier votant n’a alors plus de délai pour changer.
- Un vote déjà validé reste compté si son auteur se déconnecte. Un joueur déconnecté sans vote ne bloque pas la révélation ; son absence est visible au tableau. L’hôte peut révéler à tout moment, même avec des votes manquants. Des manches avec moins de trois joueurs connectés restent donc possibles après lancement.
- Un joueur seul au meilleur score et ayant au moins 5 points remporte immédiatement la partie sur le plan logique. La manche affiche ses résultats ; « Voir le gagnant » ouvre le classement final. Aucune manche suivante n’est possible après cette victoire.
- Si plusieurs joueurs partagent le meilleur score à 5 ou plus, tous les inscrits continuent jusqu’à ce qu’un seul soit en tête. Un gagnant peut donc terminer à 6, 7 points ou davantage ; le nombre exact reste affiché à côté des cinq pastilles.
- Le paquet d’images est épuisé avant remélange. Pour les hashtags, les trois cartes restantes après 12 manches sont consommées, puis le paquet est reconstitué pour compléter la manche. Les doublons de cette manche sont différés sans être perdus. Il y a toujours six hashtags distincts.
- « Rejouer avec les mêmes joueurs » remet les scores et paquets à zéro et revient au salon. Le nouveau lancement exige encore trois joueurs connectés.

## Accessibilité et présentation

Labels explicites, champs numériques, boutons d’au moins 48 px, `aria-pressed` sur les choix, focus visible, statut annoncé sans répétition inutile, styles clair/sombre selon les préférences système et réduction des animations selon `prefers-reduced-motion`. Les données des autres joueurs sont toujours affichées comme texte. La carte ne comporte que « Image N » comme titre, et la même désignation comme texte alternatif.

Le texte alternatif respecte la demande de ne pas décrire l’image ; il ne permet pas à une personne aveugle d’interpréter son contenu. Aucune conformité WCAG complète n’est revendiquée. Prévoir un accompagnement oral si nécessaire.

## Validation

Voir `TESTS.md` pour les résultats et limites. Les tests du moteur sont reproductibles avec Node.js, sans dépendance :

`node tests/logic.cjs`

Node n’est nécessaire qu’à ces tests, jamais à l’utilisation ou au déploiement du jeu.
