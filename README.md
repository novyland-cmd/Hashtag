# #LeMeilleurHashtag

Application en français, HTML/CSS/JavaScript vanille sans compilation, pour 3 à 8 joueurs. Jeu de Yvon Landry · NovyLand Games.

## Version 1.10 — photos et hashtags fournis

- 48 photos de la nouvelle archive `Images.zip` sont intégrées sans recompression : `image-01.jpg` à `image-30.jpg`, puis `Image-31.PNG` à `Image-48.PNG`. La casse des noms est conservée et référencée explicitement dans `IMAGE_FILES` pour GitHub Pages.
- Les anciennes photos sont remplacées. Les 48 cartes sont tirées sans répétition jusqu’à épuisement, puis le paquet est remélangé, y compris lors d’une revanche.
- 147 hashtags uniques issus de la liste fournie sont dans `HASHTAGS`, en haut de `script.js`. Les répétitions de `#TropTard`, `#SansFiltre` et `#TropMignon` ont été supprimées. `#Oops` et `#Oups` sont conservés : leur orthographe est différente.
- La note sur les images et les hashtags sous le logo est supprimée.
- Les données des images sont inchangées, contrôlées par SHA-256. `images/provenance.json` décrit les fichiers actuels et leurs dimensions. Les métadonnées techniques macOS de l’archive sont ignorées.
- Les règles de validation, les reconnexions et la confidentialité de la version 1.9 restent en vigueur.

Le pied de page affiche **Version 1.10 · Cartes sur table**. Remplacer tous les fichiers sur GitHub Pages, y compris le dossier `images`, recharger tous les onglets et créer une nouvelle partie. Révision des ressources : `20261130-4` ; protocole : `dlh-20261130-4`, pour éviter de mélanger les anciens et les nouveaux jeux de photos.

## Historique — version 1.9 — attendre la validation de chacun

La version 1.8 pouvait révéler les résultats après une brève coupure d’un joueur, avant sa validation. Cette version distingue désormais **la présence réseau** et **les validations attendues**.

- Chaque manche attend les joueurs inscrits qui n’ont pas quitté, même si une coupure est déjà visible au début de la manche. La liste ne diminue pas à cause d’un rechargement, d’une reconnexion ou d’un battement manquant.
- Choisir une carte ne transmet aucun vote. Seul le bouton « Valider mon vote » enregistre la réponse auprès de l’hôte. Le compteur affiche « X/Y ont validé leur vote ».
- Un départ volontaire retire toujours le joueur des validations attendues. Une coupure conserve sa place et son droit de valider.
- Pour éviter un blocage définitif, l’hôte dispose de **« Continuer sans les joueurs déconnectés »**. Cette décision retire uniquement les joueurs actuellement déconnectés qui n’ont pas validé, pour la manche en cours. Les joueurs encore connectés restent attendus. Les votes déjà validés sont conservés.
- Un joueur écarté explicitement ne peut pas ajouter un vote tardif à sa reconnexion pendant cette manche. Il peut participer à la suivante.
- « Terminer le vote et révéler » demande maintenant une seconde action **« Confirmer la révélation »**. « Attendre les validations » annule cette demande. Une sélection ou un premier clic de l’hôte ne peut donc pas révéler les résultats.

Le titre reste **#LeMeilleurHashtag** ; le pied de page affiche **Version 1.9 · Cartes sur table**. Remplacer tous les fichiers, recharger chaque onglet et créer une nouvelle partie. Protocole de cette version : `dlh-20261130-3`, afin de refuser le mélange avec les anciennes règles. Révision des fichiers : `20261130-3`.

## Historique — version 1.8, joueurs actifs et titre

L’application porte désormais le titre **#LeMeilleurHashtag**, dans le logo, le titre de l’onglet et le partage du lien. Le pied de page affiche **Version 1.8 · Cartes sur table**.

Un joueur actif est un joueur **connecté qui n’a pas quitté**. Le compteur et la révélation automatique utilisent la même définition. Un joueur ayant quitté ou marqué déconnecté ne bloque plus la manche. Dès que tous les actifs ont voté, les résultats sont révélés. Ce contrôle se fait à l’arrivée d’un vote, mais aussi après un départ, une fermeture de canal ou l’expiration du délai de présence : aucun nouveau vote n’est nécessaire pour débloquer une manche déjà complète.

Une fermeture de canal détectée peut être traitée immédiatement ; une coupure silencieuse est détectée après environ 20 à 24 secondes avec les battements actuels, tant que la page de l’hôte s’exécute normalement. Les votes validés avant une déconnexion restent comptés. Un départ volontaire retire le vote encore secret. Si un joueur revient avant la révélation et n’a pas encore voté, son vote redevient attendu ; après révélation, il ne peut plus modifier cette manche.

**Mise à jour : remplacer tous les fichiers, recharger les onglets et créer une nouvelle partie.** Le protocole est révisé (`dlh-20261130-2`) afin de refuser le mélange avec les anciennes versions qui appliquaient une autre règle de présence. Le préfixe PeerJS `novyland-dlh-` et les identités locales de reconnexion restent inchangés.

## Historique — version 1.7, meeple et résumé

Le pion décoratif est remplacé par celui de Novyland. `assets/meeple-novy.png` est une version détourée pour s’intégrer sur la feutrine ; `assets/meeple-novy-original.png` conserve le fichier fourni sans modification. La provenance et le prompt de détourage sont dans `assets/meeple-provenance.json`. Les décorations restent masquées sur les plus petits écrans, comme auparavant.

Chaque tuile présente maintenant **le nom, les points et le statut sur la même ligne**, puis les cinq jetons en dessous. Le tri décroissant et le podium sont conservés. Un nom très long peut être abrégé visuellement avec des points de suspension pour ne pas décaler les points et le statut ; le texte complet reste dans le document et dans le titre du nom.

Le pied de page affiche **Version 1.7 · Cartes sur table**. Remplacer tous les fichiers, y compris `assets/`, puis recharger les onglets. Révision des fichiers pour le cache : `20261130-1`.

## Historique — version 1.6, tuiles et podium

Les joueurs s’affichent désormais **une tuile par ligne**, dans le salon comme pendant la partie. Chaque tuile possède trois blocs : nom, informations (points et statut), puis les cinq jetons. La hauteur s’adapte au texte ; les jetons peuvent revenir à la ligne si nécessaire. Les tuiles sont triées par score décroissant sans modifier l’ordre interne des joueurs. En cas d’égalité, l’ordre d’inscription reste stable.

L’écran de fin met le vainqueur en évidence : trophée, nom en grand, nombre de points, première marche dorée au centre du podium, puis classement complet. Les rangs sont partagés en cas d’égalité (par exemple 1, 2, 2) et les joueurs ayant quitté sont listés séparément. Le nom d’un joueur reste affiché comme du texte, y compris dans le podium.

Le pied de page affiche **Version 1.6 · Cartes sur table**. Publier tous les fichiers, y compris `assets/`, puis recharger les onglets. Les références CSS et JavaScript portent la révision `20261129-7` pour renouveler le cache.

## Historique — version 1.5, matières et composition

Le design a été rapproché de l’image de référence fournie : feutrine texturée, papier crème grainé, jetons avec grain du bois, logo à doubles contours rouges, rubans découpés, cartes épaisses, grandes cartes de vote et bouton corail. Le compteur précède la photo et les choix se trouvent sous celle-ci, comme dans la maquette. Le bouton « Quitter » est en haut ; son libellé accessible précise que le départ de l’hôte termine la partie pour tous.

Les matières locales sont dans `assets/felt.png`, `assets/paper.png` et `assets/wood.png`. Elles ont été générées avec l’outil intégré de génération d’images à partir de la référence ; les prompts sont conservés dans `assets/materials-prompts.json`. Les petites cartes et le pion décoratifs sont des SVG locaux. Le dossier **`assets/` doit être publié avec les autres fichiers**. Les décorations de marge sont masquées sur petit écran pour préserver l’espace de jeu.

Les polices Lilita One et Bree Serif renforcent le style de la référence, avec des polices de repli. Toutes les commandes et tous les textes restent de vrais éléments HTML, avec focus visible, noms accessibles et choix annoncés par `aria-pressed`. Les coches décoratives des scores sont masquées aux lecteurs d’écran. Les animations respectent la préférence de réduction du mouvement.

La question est « Quel hashtag est le meilleur ? ». Le numéro **Version 1.5 · Cartes sur table** est visible dans le pied de page. Les espaces insécables avant les points d’interrogation empêchent une ponctuation isolée sur mobile. Les règles, le protocole réseau et les 31 JPEG fournis sont conservés. Les hashtags restent provisoires.

Remplacer le contenu du dépôt, y compris `assets/`, puis recharger tous les onglets. Les références CSS/JavaScript portent le numéro de révision `20261129-6` pour renouveler le cache. Consulter les nouveaux contrôles dans `TESTS.md` ; les essais mobiles sont des vues étroites dans le navigateur de test, sans prétendre à un test sur téléphone physique.

## Historique — version 1.4, première intégration

Le style choisi est maintenant intégré à l’application : fond vert feutrine, cartes crème en relief, boutons corail, numéros ronds et pastilles inspirées des jetons en bois. La photo reste entière, dans une carte légèrement inclinée. Les hashtags s’affichent en deux colonnes quand la place le permet, puis une seule sur les écrans les plus étroits.

La question de vote est **« Quel hashtag est le meilleur ? »**. Le numéro **« Version 1.4 · Cartes sur table »** est affiché en bas de tous les écrans. Les 31 images fournies et les protections de la version précédente sont conservées. Les textures sont dessinées en CSS : aucun nouvel élément externe n’est requis pour ce thème.

Après remplacement des fichiers sur GitHub Pages, recharger chaque onglet pour obtenir le nouveau thème. Le protocole de jeu est inchangé par rapport à la version 1.3 ; le numéro des fichiers CSS/JavaScript a été actualisé pour le cache.

## Identités entre onglets — correction conservée depuis la version 1.3

Chaque clic sur « Rejoindre » crée un joueur distinct, même si deux onglets démarrent avec le même stockage de session. Pour retrouver une place après rechargement, utiliser « Retrouver la partie ». Une autre page ne peut plus remplacer silencieusement un joueur encore actif. Le moteur attend les validations prévues pour la manche. Depuis la version 1.9, une coupure ne retire plus automatiquement un joueur de cette liste ; l’hôte peut décider explicitement de continuer sans les déconnectés.

Après mise à jour du dépôt, **remplacer tous les fichiers de l’application, fermer les anciennes parties, puis recharger chaque onglet**. Le pied de page doit désormais afficher **Version 1.10 · Cartes sur table**. Les références CSS/JavaScript comportent un numéro de version pour éviter de reprendre un ancien fichier du cache. Les échanges réseau incluent aussi une version de protocole ; des versions incompatibles sont refusées avec un message invitant à recharger.

## GitHub Pages

1. Déposer **le contenu de ce dossier**, dont `index.html`, `style.css`, `script.js` et `images/`, à la racine du dépôt.
2. Dans Settings → Pages, publier la branche et le dossier contenant ces fichiers.
3. Ouvrir l’URL HTTPS générée. Aucun build, compte applicatif, clé API ou installation npm n’est nécessaire. Conserver le dossier `assets/` contenant les matières et les décorations.
4. L’hôte entre son nom, crée le salon, puis partage son lien ou son numéro. Les autres joueurs ouvrent la même application et rejoignent. Le lancement exige 3 joueurs connectés.

Les chemins relatifs fonctionnent aussi quand Pages héberge l’application dans un sous-dossier de dépôt. Les dossiers `tests/` et ce document sont facultatifs pour l’hébergement.

Pour essayer localement depuis ce dossier : `python3 -m http.server 8000`, puis ouvrir http://localhost:8000. Un fichier ouvert en `file://` n’est pas la méthode de test recommandée. Pour des téléphones distants, préférer l’URL HTTPS Pages.

## Réseau et confidentialité

PeerJS **1.5.4** est chargé depuis `https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js`. L’identifiant hôte est `novyland-dlh-` suivi d’un nombre de 1000 à 9999. Une collision déclenche une nouvelle tentative, jusqu’à 20 réessais. L’hôte seul traite les actions, tire les cartes, calcule les scores et change les phases.

Chaque joueur, y compris l’écran normal de l’hôte, reçoit une vue créée par une liste blanche. Avant révélation, elle contient les noms, scores, présences, indicateurs « a voté » et **son propre vote uniquement**. Les votes adverses, les secrets d’identité et les paquets ne sont jamais transmis dans cette vue. Les messages d’un joueur ne peuvent ni révéler une manche ni modifier les scores. Les votes sont validés par connexion authentifiée, numéro de manche et choix entier de 0 à 5. Les noms sont limités à 24 caractères et affichés avec `textContent`, sans insertion HTML.

L’hôte, en tant qu’autorité sur son propre appareil, détient nécessairement les votes et peut inspecter sa mémoire. La confidentialité protège les joueurs entre eux, pas contre un hôte qui modifie le code ou ouvre ses outils de développement. Un numéro à quatre chiffres facilite la jointure ; il ne constitue pas un contrôle d’accès privé. Ne pas utiliser de noms sensibles.

« Sans serveur » signifie **sans serveur de jeu à déployer**. Internet, le CDN et le service public de signalisation PeerJS restent nécessaires ; Google Fonts est facultatif avec repli système. PeerJS établit les connexions WebRTC via sa signalisation : https://peerjs.com/client/getting-started . Certains réseaux, VPN ou NAT peuvent empêcher les connexions directes. Aucun service TURN dédié ni garantie de disponibilité du service public ne sont fournis.

## Reconnexion et présence

- Un identifiant de joueur et un secret aléatoire sont enregistrés dans `sessionStorage` pour cet onglet. Le secret n’est communiqué qu’à l’hôte lors de la jointure ; il n’apparaît jamais dans les vues publiques. Pour notifier son départ, utiliser « Quitter la partie » ; fermer un onglet joueur est traité comme une déconnexion temporaire pour permettre son rechargement et sa reconnexion. Si le réseau est déjà coupé, la notification de départ ne peut pas parvenir à l’hôte : celui-ci peut terminer le vote manuellement.
- Après veille, perte de liaison ou retour sur l’onglet : tentatives automatiques de reconnexion. Un joueur connu peut reprendre sa place après le lancement, uniquement avec son secret d’origine. Sa connexion précédente est remplacée.
- Après rechargement d’un **joueur**, cliquer sur « Retrouver la partie » dans le même onglet. « Rejoindre » crée désormais toujours un nouveau joueur, tandis que « Retrouver la partie » et les reconnexions automatiques conservent l’identité existante. Son score et son vote validé sont récupérés auprès de l’hôte.
- Battements toutes les 4 secondes ; un joueur silencieux est marqué déconnecté au-delà de 20 secondes environ. Une fermeture détectée peut être traitée plus tôt. L’absence de réponse de l’hôte provoque aussi de nouvelles tentatives.
- Les places restent réservées aux joueurs temporairement déconnectés. « Quitter la partie » permet un départ volontaire à tout moment : la place est libérée au salon, et un retour après départ volontaire est refusé une fois la partie commencée. Aucun nouveau joueur n’entre après lancement ; aucune expulsion n’est prévue.
- **L’hôte doit garder sa page ouverte et son téléphone éveillé.** Aucun transfert d’hôte, stockage persistant de partie ou rétablissement après fermeture/rechargement de l’hôte n’est fourni. « Quitter et terminer la partie » diffuse immédiatement une fermeture pour tous. Une fermeture ou un rechargement de sa page tente également de notifier les joueurs. Si cet envoi est impossible (coupure brutale, processus détruit), chaque client termine après environ 30 secondes sans réponse de l’hôte. Une veille ou une coupure de plus de 30 secondes peut donc aussi terminer la session sur les clients : sans serveur externe, on ne peut pas distinguer avec certitude une fermeture d’une perte de réseau.
- Si `sessionStorage` est bloqué ou effacé, l’identité ne survit pas au rechargement. Un nouvel onglet ne garantit pas de retrouver son identité. Une nouvelle inscription avec « Rejoindre » génère une identité distincte même si le stockage a été copié depuis un autre onglet. Une tentative de reprise depuis un autre onglet ne peut pas remplacer un joueur dont la connexion est encore active.

## Décisions de règles

- Majorité **relative** : un seul hashtag ayant strictement plus de voix que tous les autres gagne. Une égalité au maximum donne zéro point à tous ; zéro vote donne aussi zéro point.
- Les votes peuvent être modifiés et validés jusqu’au traitement de la révélation par l’hôte. Le dernier vote validé reçu fait foi. Le moteur refuse toute révélation automatique tant que tous les participants encore attendus pour la manche n’ont pas validé leur vote. Seule l’action explicite de l’hôte peut contourner cette attente. Dès que tous les participants encore attendus ont validé, révélation automatique : le dernier votant n’a alors plus de délai pour changer.
- Les résultats restent secrets jusqu’à la validation de tous les participants attendus, ou jusqu’à une révélation forcée et confirmée par l’hôte. Une déconnexion ne retire aucun participant automatiquement ; l’hôte peut décider de continuer sans les déconnectés qui n’ont pas encore validé. Les votes déjà validés restent enregistrés pendant une déconnexion temporaire. En revanche, un départ volontaire retire le joueur de ce nombre et supprime son vote encore secret ; les résultats déjà révélés restent inchangés. Après révélation, « Manche suivante » ouvre le prochain vote. La partie peut continuer avec moins de trois participants après des départs ; trois restent nécessaires pour un nouveau lancement au salon.
- Un joueur seul au meilleur score et ayant au moins 5 points remporte immédiatement la partie sur le plan logique. La manche affiche ses résultats ; « Voir le gagnant » ouvre le classement final. Aucune manche suivante n’est possible après cette victoire.
- Si plusieurs joueurs partagent le meilleur score à 5 ou plus, tous les joueurs qui n’ont pas quitté continuent jusqu’à ce qu’un seul soit en tête. Un gagnant peut donc terminer à 6, 7 points ou davantage ; le nombre exact reste affiché à côté des cinq pastilles.
- Le paquet d’images est épuisé avant remélange. Pour les hashtags, les trois cartes restantes après 12 manches sont consommées, puis le paquet est reconstitué pour compléter la manche. Les doublons de cette manche sont différés sans être perdus. Il y a toujours six hashtags distincts.
- « Rejouer avec les mêmes joueurs » garde les joueurs qui n’ont pas quitté, remet les scores et paquets à zéro et revient au salon. Le nouveau lancement exige encore trois joueurs connectés.

## Accessibilité et présentation

Labels explicites, champs numériques, boutons d’au moins 48 px, `aria-pressed` sur les choix, focus visible, statut annoncé sans répétition inutile, styles clair/sombre selon les préférences système et réduction des animations selon `prefers-reduced-motion`. Les données des autres joueurs sont toujours affichées comme texte. La carte ne comporte que « Image N » comme titre, et la même désignation comme texte alternatif.

Le texte alternatif respecte la demande de ne pas décrire l’image ; il ne permet pas à une personne aveugle d’interpréter son contenu. Aucune conformité WCAG complète n’est revendiquée. Prévoir un accompagnement oral si nécessaire.

## Validation

Voir `TESTS.md` pour les résultats et limites. Les tests du moteur sont reproductibles avec Node.js, sans dépendance :

`node tests/logic.cjs`

`node tests/multitabs.cjs`

`node tests/active-voters.cjs`

Node n’est nécessaire qu’à ces tests, jamais à l’utilisation ou au déploiement du jeu.

## Version 1.11 — casse des chemins JPEG

Les 30 JPEG utilisent maintenant les noms minuscules déjà enregistrés dans Git (`images/image-01.jpg` à `images/image-30.jpg`). Cela corrige les liens qui fonctionnaient sur macOS mais échouaient sur GitHub Pages. Les 18 PNG gardent leurs noms `Image-31.PNG` à `Image-48.PNG`. Aucun contenu photo ni règle de jeu ne change. Révision des ressources : `20261130-5`.

## Version 1.12 — rejoindre au premier plan

L’accueil présente le nom et le numéro à quatre chiffres avant le bouton principal « Rejoindre la partie ». Ce bouton s’active une fois les deux champs remplis ; Entrée suit ce parcours. Le lien partagé préremplit le numéro. La création reste accessible par un bouton crème dans la section « Tu organises la partie ? » et ne nécessite pas de numéro. La reconnexion conserve l’identité via « Retrouver ma partie ». Pendant une connexion, les actions sont désactivées et le bouton indique « Connexion… ». Version visible : 1.12 ; ressources : 20261130-6.
