# Fiche source

Extension de navigateur (Manifest V3) pour Chrome, Firefox et Microsoft Edge. Elle affiche, dans une petite fenêtre, le titre et le domaine de l'onglet actif. C'est une première version (0.1.0) : elle ne sauvegarde rien et ne fait aucun appel réseau.

## Pourquoi la permission `activeTab`

L'extension a besoin de lire le titre et l'adresse de l'onglet en cours. `activeTab` donne cet accès uniquement à l'onglet actif, et seulement après un clic sur l'icône de l'extension. Il n'y a ni accès permanent, ni accès à tous les sites, ni autre permission. Seul le nom de domaine (hostname) est affiché, sans le chemin ni les paramètres de l'adresse.

## Télécharger le code

1. Sur la page du dépôt GitHub, cliquer sur **Code**, puis **Download ZIP**.
2. Décompresser le fichier ZIP. Le dossier obtenu (par exemple `fiche-source-main`) doit contenir directement `manifest.json`.

## Charger l'extension dans Chrome

1. Ouvrir `chrome://extensions`.
2. Activer le **Mode développeur** (en haut à droite).
3. Cliquer sur **Charger l'extension non empaquetée** et choisir le dossier décompressé.
4. Épingler l'icône via le menu des extensions (icône puzzle) si besoin.

Pour la retirer : sur `chrome://extensions`, cliquer sur **Supprimer** sur la carte « Fiche source ».

## Charger l'extension dans Microsoft Edge

1. Ouvrir `edge://extensions`.
2. Activer le **Mode développeur** (interrupteur dans le panneau de gauche).
3. Cliquer sur **Charger l'extension décompressée** et choisir le dossier décompressé.
4. Épingler l'icône via le menu des extensions (icône puzzle) si besoin.

Pour la retirer : sur `edge://extensions`, cliquer sur **Supprimer** sur la carte « Fiche source », puis confirmer.

## Charger l'extension dans Firefox

1. Ouvrir `about:debugging#/runtime/this-firefox`.
2. Cliquer sur **Charger un module complémentaire temporaire...**.
3. Sélectionner le fichier `manifest.json` du dossier décompressé.
4. Si l'icône n'apparaît pas, l'épingler depuis le menu des extensions (icône puzzle).

Pour la retirer : sur la même page, cliquer sur **Supprimer** sous « Fiche source ». Le chargement est temporaire : le module disparaît aussi à la fermeture de Firefox.

## Essais à vérifier (dans chaque navigateur)

1. **Page https avec un chemin long** (par exemple `https://fr.wikipedia.org/wiki/Mozilla_Firefox?x=1`) : le titre de la page s'affiche, et le domaine affiché est `fr.wikipedia.org`, sans chemin ni paramètres.
2. **Page http** (par exemple `http://example.com`) : le titre et le domaine `example.com` s'affichent.
3. **Page interne** (`chrome://extensions` dans Chrome, `edge://extensions` dans Edge, `about:debugging` dans Firefox) : « Non disponible » apparaît dans les deux champs, avec un message qui invite à ouvrir un site http ou https.
4. **Page sans titre** : « Titre indisponible » s'affiche à la place du titre, et le domaine reste correct. Selon le navigateur, un onglet sans titre peut renvoyer son adresse au lieu d'une chaîne vide, ce qui peut empêcher d'observer ce cas. [À compléter avec la page de test utilisée et le résultat constaté]

Vérification supplémentaire : l'onglet « Réseau » des outils de développement de la fenêtre de l'extension ne doit montrer aucune requête.
