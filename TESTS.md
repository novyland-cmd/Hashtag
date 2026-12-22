# Vérifications — version 1.13

Les cinq suites Node couvrent le moteur, les images, la validation des votes, les pages avec WebSocket simulé et la restauration de la salle après copie structurée. Wrangler vérifie la compilation avec `npx wrangler@4 deploy --dry-run`. Les essais sur téléphones et le stockage Cloudflare réel restent à valider. Les résultats PeerJS ci-dessous concernent les versions précédentes.

# Vérifications — version 1.12

Les tests d’interface simulés vérifient l’action principale de jointure, le bouton de création séparé, les champs requis, le nettoyage des caractères non numériques, le lien prérempli et l’absence de création accidentelle à la touche Entrée. Les parcours création, jointure, reconnexion, vote et podium passent. Le contrôle visuel navigateur n’a pas pu démarrer (accès au cache Playwright refusé) ; aucun essai sur Safari ou téléphone physique n’est revendiqué pour cette version. Les 17 tests moteur, les 10 régressions de validation et les 48 chemins d’images passent également.

# Vérifications — version 1.11

- Cause identifiée : les chemins JPEG du JavaScript avaient une majuscule (`Image-xx.jpg`) alors que l’index Git enregistrait des minuscules (`image-xx.jpg`). La casse est maintenant identique dans le dossier, le JavaScript et Git, y compris pour les images 5, 21 et 26.
- Les 48 fichiers se décodent ; leurs empreintes SHA-256 correspondent à la provenance. Aucun contenu photo modifié.
- Nouveau test `node tests/images.cjs` : vérifie la présence et la casse exacte des 48 chemins, même sur macOS, et les trois chemins signalés.
- 17 tests de logique, 10 régressions des validations et le scénario multi-onglets simulé passent.
- Le contrôle navigateur supplémentaire n’a pas pu démarrer : accès refusé au dossier de cache Playwright. Aucun nouvel essai navigateur ou sur le site publié n’est revendiqué.
- Pied de page : version 1.11 ; révision des ressources : 20261130-5. Les règles et le protocole multijoueur sont inchangés.

# Vérifications — version 1.10

- 48 photos décodées avec succès ; noms exacts référencés dans l’application, JPEG et PNG compris ; SHA-256 identiques aux fichiers de l’archive fournie. Les anciennes cartes `image-xx.jpg` ont été supprimées.
- 147 hashtags uniques ; trois répétitions supprimées ; les orthographes distinctes `#Oops` et `#Oups` sont conservées.
- 17 tests du moteur réussis, dont l’épuisement des 48 photos et le remélange des 147 hashtags sans doublon dans une manche.
- 10 régressions sur les validations et les déconnexions réussies ; scénario simulé complet de trois onglets réussi (confidentialité, dernière validation, reconnexion, exclusion explicite, classement et revanche).
- Note sous le logo retirée ; numéro de version et révision des ressources mis à jour.
- Aucun nouvel essai de connexion PeerJS réelle ni de Safari iOS pour cette mise à jour des contenus. Les essais réseau ci-dessous sont historiques.

# Validation — 29 novembre 2026

## Version 1.9 — contrôle actuel de la validation

**27 tests réussissent : 17 tests généraux et 10 régressions de validation**, ainsi que les scénarios de transport simulé. Vérification de syntaxe réussie.

Les régressions vérifient : aucune révélation à deux validations sur trois ; choix de carte sans vote réseau ; coupure du troisième avant validation ; retour avant et après exclusion explicite ; coupure au passage à la manche suivante ; retrait limité aux joueurs déconnectés sans vote validé ; conservation des votes reçus ; absence de double point ; maintien du tri, du podium et de la revanche. La simulation de présence silencieuse pendant 21 secondes montre maintenant une attente, puis une continuation décidée par l’hôte. Les tests incluent aussi le cas « un parti, un déconnecté », avec l’action explicite permettant de poursuivre.

**Parcours PeerJS réel entre trois onglets** sur les fichiers finaux :

1. L’hôte et Alice valident. Bob sélectionne une carte mais ne valide pas : le compteur reste 2/3, son bouton Valider est actif et aucun résultat n’est visible.
2. Bob recharge sa page. L’hôte le voit déconnecté ; la manche reste ouverte à 2/3 et affiche le bouton « Continuer sans les joueurs déconnectés ». Ce bouton n’est pas utilisé pendant ce parcours afin de conserver sa place.
3. Bob clique sur « Retrouver la partie », sélectionne son choix puis valide. Les résultats sont révélés à ce moment seulement ; les trois votes sont présents et les deux membres de la majorité gagnent un point.
4. À la manche suivante, le premier clic de l’hôte sur « Terminer le vote et révéler » n’affiche aucun résultat : une confirmation est demandée. « Attendre les validations » laisse la manche ouverte à 0/3.

Le serveur local a dû être relancé avant ce parcours. Aucun essai sur téléphones physiques ou Safari iOS n’est revendiqué. Les sections historiques décrivent des règles antérieures ; la politique de la version 1.9 ci-dessus les remplace.

## Historique — version 1.8

- Le cas « un joueur parti, un déconnecté, tous les actifs ont voté » a été reproduit par un nouveau test sur la version 1.7 : le test échouait, car le joueur déconnecté restait attendu. Il réussit après la correction.
- **17 tests généraux et 7 nouvelles régressions passent (24 au total)**. Les règles de présence ont été actualisées pour la demande actuelle : seuls les connectés n’ayant pas quitté sont requis. Les tests couvrent le cas mixte, le refus de révéler lorsqu’un actif manque encore, la disparition du dernier joueur attendu, la conservation d’un vote reçu, la reconnexion avant et après révélation et l’absence totale de joueurs actifs.
- Le scénario de transport simulé vérifie la fermeture de connexion après deux votes, le cas exact avec un joueur ayant quitté et un déconnecté, ainsi qu’une liaison restée ouverte mais silencieuse pendant 21 secondes. Le délai de présence déclenche la révélation sans arrivée d’un nouveau vote ; le joueur actif continue à envoyer ses battements. Le parcours complet jusqu’au podium et à la revanche passe également.
- Un essai **PeerJS réel** entre trois pages du navigateur de test a confirmé l’attente à 2/3 tant que le troisième était présent. Sa page a été fermée sans voter ; après détection de sa déconnexion, les résultats ont été révélés automatiquement et les deux votants ont gagné un point. L’un des clients utilisait une vue étroite à 320 px de largeur utile. Aucun test sur téléphones physiques ou entre réseaux distincts n’est revendiqué.
- Le titre de l’onglet et le logo affichent #LeMeilleurHashtag. Contrôle à 320 px : aucune barre horizontale (`scrollWidth === clientWidth`). Le numéro de version est 1.8. Le nouveau protocole interdit le mélange de versions de règles différentes.

Les sections ci-dessous documentent l’historique ; les anciennes assertions imposant d’attendre un joueur déconnecté sont remplacées par les contrôles de la version 1.8.

## Historique — version 1.7

- Les 17 tests du moteur et le scénario multi-onglets passent. Le parcours complet vérifie maintenant les trois champs du résumé dans leur conteneur, les cinq jetons en dessous, le tri des scores, le podium et la revanche.
- Contrôle visuel à **320 px de largeur utile** sur le HTML produit par le rendu de l’interface : nom, points et statut alignés sur une ligne, jetons sur la ligne suivante, sans débordement du résumé. Le nom « Novyland » reste lisible ; un nom de 24 caractères est abrégé visuellement.
- Contrôle sur page large : le décor utilise `assets/meeple-novy.png` et s’affiche sur la feutrine sans carré blanc. Transparence du fichier vérifiée ; source fournie conservée à l’identique.
- Les contrôles visuels utilisent des captures HTML statiques issues du scénario automatisé ; aucune nouvelle session PeerJS réelle n’a été exécutée pour cette modification de présentation. Les essais réseau des versions précédentes restent décrits ci-dessous.

## Historique — version 1.6

- **17 tests du moteur réussis**, dont un nouveau test du tri décroissant, des rangs partagés en cas d’égalité, de la stabilité entre scores identiques et de l’absence de modification des données d’origine.
- Le scénario d’interface multi-onglets passe. Il inclut maintenant une partie complète de cinq manches : vérification des trois blocs de chaque tuile et de cinq jetons, tri après chaque manche, victoire avec scores 5–3–2, podium aux bons noms et bons rangs, classement final complet et revanche remettant les points à zéro.
- Contrôle du salon dans le vrai navigateur, avec une connexion PeerJS réelle entre « Yvon » et « Novyland ». Les deux tuiles occupent chacune toute la largeur disponible sur ordinateur et sur une vue mobile de **320 px de largeur utile**. Les positions verticales mesurées des trois blocs sont distinctes ; les cinq jetons restent dans chaque tuile. `scrollWidth === clientWidth`, pour les tuiles et pour la page.
- Contrôle visuel du podium dans une vue mobile de **375 px de largeur utile**, sans débordement horizontal, avec un nom long pour la troisième place. Ce contrôle utilise le HTML produit par le véritable rendu de l’application à la fin du scénario automatisé, figé dans une page temporaire ; il ne constitue pas un parcours de victoire PeerJS réel dans le navigateur.
- Les vues mobiles sont des cadres étroits de navigateur, pas des essais sur téléphone physique ou dans Safari iOS. Le numéro de version et l’intégrité de l’archive sont vérifiés. Les pages temporaires de contrôle sont exclues de la livraison.

## Historique — version 1.5

- Trois textures locales créées et intégrées (feutrine, papier et bois), avec les prompts de génération ; deux décorations SVG locales. Les 31 images du jeu sont conservées sans modification.
- Contrôle visuel de l’accueil, du salon, des scores, du vote, d’un choix sélectionné et de la révélation, avec comparaison à la référence. Le logo, les épaisseurs, les rubans et la composition verticale ont été retravaillés.
- Les vues mobiles sont obtenues en affichant **la vraie application** dans deux fenêtres iframe de 390 et 335 px. Avec les barres de défilement du navigateur, les largeurs utiles mesurées sont respectivement **375 et 320 px**. `scrollWidth === clientWidth` dans les deux cas : aucun débordement horizontal. La fenêtre d’ordinateur mesure 1265 px, sans débordement non plus. Il ne s’agit pas d’une émulation de Safari iOS ni d’essais sur téléphones physiques.
- Les choix s’affichent en deux colonnes à la première taille, et une colonne à la plus petite. Les zones tactiles mesurées font au minimum **46 px** de haut (Quitter), les cartes 65 à 72 px, le bouton principal 73 px sur petit écran.
- Parcours **PeerJS réel** entre trois pages du navigateur de test : hôte dans la vue mobile 375 px, premier invité dans une page large, troisième joueur dans la vue 320 px. Les deux premiers votes laissent la manche ouverte et les choix disponibles au troisième joueur. Son vote déclenche ensuite la révélation ; les deux joueurs de la majorité gagnent 1 point, le troisième reste à zéro.
- Le client sur page large ne présente aucune erreur console. Le cadre de test mobile a enregistré une erreur `MutationObserver.observe` pendant la navigation de l’iframe ; l’application ne contient pas d’utilisation de MutationObserver et le parcours n’a pas été bloqué. L’origine de ce message du cadre de test n’a pas été attribuée.
- Une dernière correction d’accessibilité remplace les coches décoratives des scores par des éléments masqués aux lecteurs d’écran et donne un nom explicite à chaque bouton de choix. Le moteur et le scénario multi-onglets sont revérifiés sur ces fichiers finaux.
- La version 1.5 et les chemins des ressources sont vérifiés avant archivage. L’archive de livraison exclut les cadres temporaires de test.

## Version 1.4 — thème Cartes sur table

- Le style 2 retenu est implémenté dans les écrans d’accueil, salon, vote, révélation et classement.
- Question de vote : « Quel hashtag est le meilleur ? » ; pied de page : « Version 1.4 · Cartes sur table ».
- Les 16 tests du moteur et le scénario d’interface multi-onglets passent après cette mise à jour. La syntaxe JavaScript est valide.
- Nouveau parcours réel avec trois onglets connectés par PeerJS : salon, lancement, vote de l’hôte puis du deuxième joueur, attente à 2/3, troisième vote et révélation automatique. Les deux joueurs de la majorité gagnent chacun un point ; le troisième reste à zéro.
- Contrôle visuel du thème à l’accueil, au vote, à la révélation et du numéro de version en bas de page. Aucun débordement visible ni erreur console dans le parcours testé à une largeur effective de 1265 px.
- L’émulation demandée à 390 px n’a pas changé la largeur effective du navigateur ; le rendu à cette largeur et sur Safari mobile reste donc à vérifier sur appareil. Le CSS comporte les adaptations à 760 px et 360 px, sans revendiquer une validation visuelle de ces deux tailles.
- Les JPEG fournis sont conservés à l’identique, vérifiés par SHA-256. Les hashtags restent provisoires.

## Tests automatisés du moteur — version actuelle

Commande : `node tests/logic.cjs`. **16 tests réussis**, ainsi que `node --check script.js`.

Tests : 75 hashtags uniques ; limites de joueurs ; reconnexion authentifiée et refus d’arrivée tardive ; majorité et comptage unique ; égalité et zéro vote ; poursuite à 5 puis 6 points et victoire ; votes invalides ou périmés ; confidentialité des vues ; déconnexion sans révélation prématurée ; départ volontaire avec suppression du vote secret et ajustement du nombre de votes attendus ; conservation des résultats historiques après départ ; départ et retour au salon ; fermeture par l’hôte sans publication des votes ; paquet images ; paquet hashtags aux frontières de remélange.

## Régression multi-onglets — version 1.3

Commande supplémentaire : `node tests/multitabs.cjs`. Ce test exécute le vrai script d’interface dans trois environnements de page isolés avec un transport PeerJS simulé et deux stockages de session initialement identiques. Avant correction, l’assertion « Les trois onglets doivent être trois joueurs distincts » échouait : la seconde connexion remplaçait la première. Après correction, elle réussit.

Le scénario vérifie : trois joueurs distincts malgré le stockage copié ; refus de remplacer un joueur actif via une reprise depuis une autre page ; attente à 2/3 ; boutons du troisième encore actifs ; aucune donnée de résultat dans les vues de vote ; révélation au troisième vote ; aucune révélation après la disparition réseau d’un joueur sans vote ; révélation explicite par l’hôte ; fin pour tous quand l’hôte quitte. Un seizième test du moteur vérifie aussi que la fonction de révélation elle-même refuse deux votes sur trois, même après une déconnexion.

Un nouveau parcours **réel** entre trois onglets du navigateur intégré a confirmé le compteur 2/3, l’absence de résultats et les choix disponibles au troisième joueur. Ce troisième onglet a été rechargé, puis reconnecté avec « Retrouver la partie » : le vote restait ouvert à 2/3. Sa validation a déclenché la révélation automatique des trois votes distincts, avec égalité et zéro point.

Ce test réel n’a pas été réalisé dans Safari. Le défaut de stockage copié a été reproduit de manière contrôlée ; son lien exact avec le cas signalé sur Safari n’est pas établi. La version 1.3 évite aussi de mélanger d’anciens fichiers JavaScript et des clients de versions incompatibles.

## Nouveaux essais réels — départs et confidentialité

Sur les fichiers actuels, trois onglets ont établi de vraies connexions PeerJS. Le bouton de départ est présent dès le salon et pendant le vote. Après le vote de l’hôte uniquement, le joueur A a quitté : il est retourné à l’accueil, son statut est devenu « A quitté » et le compteur est passé de 1/3 à 1/2, sans montrer de résultats au joueur B. Le bouton « Terminer le vote et révéler » est réservé à l’hôte.

L’hôte a ensuite utilisé « Quitter et terminer la partie » pendant le vote : retour à l’accueil de l’hôte et du joueur B, avec messages explicites de fin. Aucun résultat de cette manche n’a été affiché. Aucune erreur console sur l’hôte pendant ce parcours.

Le délai de 30 secondes après disparition brutale de l’hôte et la fermeture d’onglet physique n’ont pas été exercés dans ce nouveau parcours. La fermeture propre via le bouton a été vérifiée. Les tests de logique couvrent également l’impossibilité de révéler, voter, poursuivre ou rejoindre une partie fermée.

Les essais ci-dessous sont l’historique des versions précédentes. Ils ne remplacent pas les nouveaux essais et les règles actuelles décrites ci-dessus.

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

Lors du remplacement des images uniquement, le code du jeu et les styles n’avaient pas été modifiés. Les nouvelles règles de départ ont depuis fait l’objet des tests supplémentaires détaillés au début de ce document.
