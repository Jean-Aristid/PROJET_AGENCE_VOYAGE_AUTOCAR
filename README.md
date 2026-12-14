# Horizon Autocar

Modèle de site vitrine en français pour une agence de voyages en autocar. Les circuits sont des exemples et la marque est provisoire. Les visuels générés servent à illustrer la maquette.

## Ouvrir le site

Ouvrir `index.html` dans un navigateur, ou servir le dossier avec `python3 -m http.server 8000`, puis ouvrir `http://localhost:8000`.

## Fonctionnalités

- Mise en page adaptée aux petits et aux grands écrans.
- Menu avec quatre pages, accueil, destinations, voyages de groupe et devis.
- Programmes indicatifs sur la page Destinations.
- Filtres géographiques et formulaire prérempli depuis les cartes de voyage.
- Récapitulatif téléchargeable au format texte. Les informations saisies restent dans le navigateur pendant la session.

## Personnaliser

Modifier `index.html`, `destinations.html`, `groupes.html` et `devis.html` pour adapter le contenu. Les circuits affichés sur l’accueil renvoient vers leur fiche dans `destinations.html`. **Publication** : GitHub Pages sert la racine de la branche `main`. Modifier `styles.css` pour ajuster la palette et la mise en page. Les photos sont dans `assets/`.

Pour recevoir des demandes de devis, raccorder le formulaire à un service de traitement et mettre à jour le texte de démonstration après avoir testé l’envoi. L’ensemble peut être servi par un hébergement statique, par exemple GitHub Pages.
