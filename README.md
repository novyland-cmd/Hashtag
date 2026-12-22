# #LeMeilleurHashtag

Application en français, HTML/CSS/JavaScript vanille sans compilation, pour 3 à 8 joueurs. Jeu de Yvon Landry · NovyLand Games.

## Version 1.13 — Cloudflare

L’interface reste sur GitHub Pages. Chaque téléphone communique par WebSocket sécurisé avec le Worker `hashtag-api`. Chaque numéro à quatre chiffres correspond à un Durable Object SQLite. Le serveur réutilise le moteur de `script.js`, valide les actions et envoie à chacun sa vue privée. Les parties PeerJS antérieures ne sont pas transférables.

### Publication

1. À la racine du dépôt, avec Node.js et un compte Cloudflare, exécuter `npx wrangler@4 login` si nécessaire, puis `npx wrangler@4 deploy`. La migration v1 crée la classe HashtagRoom.
2. Vérifier que [le point de contrôle](https://hashtag-api.novyland.workers.dev/health) renvoie la version 1.13. Si Wrangler indique un autre domaine, ajuster l’adresse wss dans `script.js` avant la publication du site.
3. Publier ensuite `index.html`, `script.js`, `style.css`, `assets/` et `images/` sur GitHub Pages. Origines acceptées en production : https://novyland.ca, https://www.novyland.ca et https://novyland-cmd.github.io. Recharger tous les appareils.
4. Vérifier le salon avec trois appareils, dont un Android par QR. Tester une manche complète, actualiser la page de l’hôte, reprendre sa place puis terminer la partie.

Pour un essai local, lancer `npx wrangler@4 dev --local --port 8787` et, dans un autre terminal, `python3 -m http.server 8000 --bind 127.0.0.1`. Ouvrir http://127.0.0.1:8000 dans trois onglets.

### Reconnexion et confidentialité

Le navigateur conserve l’identité et son secret dans le stockage de session de l’onglet. Après une actualisation, choisir « Retrouver ma partie », y compris pour l’hôte. Depuis la version 1.13.1, le même navigateur peut retrouver la dernière place confirmée pendant deux heures. Le nom, le code et le secret sont aussi enregistrés dans localStorage si disponible. Le délai est vérifié à la lecture. Sur un appareil partagé, quitter explicitement la partie avant de passer la main. Aucun transfert d’hôte n’est prévu. Si les tentatives automatiques échouent en cours de partie, choisir « Reprendre la partie ».

Le serveur conserve les noms, les secrets de reprise, les votes et la progression. Avant révélation, chaque joueur voit seulement son propre choix et les indicateurs de validation. Une coupure silencieuse est détectée en environ 20 à 25 secondes. La salle est supprimée lorsque l’hôte termine la partie ou après deux heures sans connexion active. Un code permet de rejoindre un salon ouvert, il ne garantit pas sa confidentialité.

## Historique — version 1.10 — photos et hashtags fournis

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

Avec le même numéro et le même nom, « Rejoindre » reprend une place enregistrée. Pour créer un joueur distinct sur le même navigateur, utiliser un autre nom. Pour retrouver une place après rechargement, utiliser « Retrouver la partie ». Une autre page ne peut plus remplacer silencieusement un joueur encore actif. Le moteur attend les validations prévues pour la manche. Depuis la version 1.9, une coupure ne retire plus automatiquement un joueur de cette liste ; l’hôte peut décider explicitement de continuer sans les déconnectés.

## Décisions de règles

- Majorité **relative** : un seul hashtag ayant strictement plus de voix que tous les autres gagne. Une égalité au maximum donne zéro point à tous ; zéro vote donne aussi zéro point.
- Les votes peuvent être modifiés et validés jusqu’au traitement de la révélation par le serveur. Le dernier vote validé reçu fait foi. Le moteur refuse toute révélation automatique tant que tous les participants encore attendus pour la manche n’ont pas validé leur vote. Seule l’action explicite de l’hôte peut contourner cette attente. Dès que tous les participants encore attendus ont validé, révélation automatique : le dernier votant n’a alors plus de délai pour changer.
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

`node tests/images.cjs`

`node tests/cloudflare.cjs`

## Version 1.11 — casse des chemins JPEG

Les 30 JPEG utilisent maintenant les noms minuscules déjà enregistrés dans Git (`images/image-01.jpg` à `images/image-30.jpg`). Cela corrige les liens qui fonctionnaient sur macOS mais échouaient sur GitHub Pages. Les 18 PNG gardent leurs noms `Image-31.PNG` à `Image-48.PNG`. Aucun contenu photo ni règle de jeu ne change. Révision des ressources : `20261130-5`.

## Version 1.12 — rejoindre au premier plan

L’accueil présente le nom et le numéro à quatre chiffres avant le bouton principal « Rejoindre la partie ». Ce bouton s’active une fois les deux champs remplis ; Entrée suit ce parcours. Le lien partagé préremplit le numéro. La création reste accessible par un bouton crème dans la section « Tu organises la partie ? » et ne nécessite pas de numéro. La reconnexion conserve l’identité via « Retrouver ma partie ». Pendant une connexion, les actions sont désactivées et le bouton indique « Connexion… ». Version visible : 1.12 ; ressources : 20261130-6.
