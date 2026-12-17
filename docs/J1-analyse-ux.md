# J1 — Audit UX/UI & Stratégie de Refonte du Portail TGR (2015 → 2026)

> **Prototype non officiel - exercice interne** — Wonderful & Co / Shadowing Mission 01  
> **Site de référence audité :** `https://www.tgr.gov.ma/wps/portal`  
> **Date d'audit :** 16 décembre 2026

---

## 1. Constats chiffrés sur le portail existant

L'inspection directe de la page d'accueil actuelle (`TGRInternet2015` sous IBM WebSphere Portal) met en évidence des freins majeurs d'ergonomie, d'accessibilité et de maintenabilité :

### A. Mise en page et responsive
- **Architecture figée en tableaux :** **47 tableaux HTML imbriqués**, aucun usage de Flexbox ou CSS Grid.
- **Largeur fixe de `1 566 px` :**
  - Sur écran portable (`1 123 px`), débordement horizontal d'environ `443 px` qui masque toute la colonne de droite (**Connexion Téléservices**) ainsi que les liens *Réclamations en ligne* et *FAQ*.
  - Sur mobile (`375 px`), la page reste bloquée à `1 566 px` sans menu mobile ni adaptation.
- **Déséquilibre vertical :** Plus de 15 bannières empilées dans la colonne de droite génèrent un vaste espace blanc inutilisé sous le contenu central.

### B. Accessibilité (WCAG) et sémantique HTML
- **0 titre sémantique** (`<h1>` à `<h3>` absents) et **0 landmark HTML5** (`<header>`, `<nav>`, `<main>`, `<footer>` absents).
- **31 images sur 35 sans attribut `alt`** (y compris les bannières de services, la bannière principale et les coordonnées postales/téléphoniques figées en JPG).
- **Langue déclarée erronée :** `<html lang="en">` sur une page HTML uniquement en français, avec un emplacement vide/cassé dans la barre supérieure pour le sélecteur de langue.
- **Contrôles non accessibles :** boutons cliquables codés en `<div>` (*Payer*, *En savoir plus..*), champ de recherche utilisant la valeur codée en dur `"Votre Texte"` au lieu d'un `<label>`/`placeholder`, et un `<input name="deftext">` vide non labellisé au-dessus de la bannière.

### C. Architecture de l'information et dette historique
- **Duplication des accès :** *Paiement en ligne* et *Avis d'imposition* apparaissent deux fois (au centre et dans la colonne de droite).
- **Contenus obsolètes et liens défaillants :** copyright `© 2015`, lien vers **Adobe Flash Player** (obsolète), bannière *Dons Covid-19*, GIFs animés (`iltizamAnime.gif`, `maroc.ma`), liens non sécurisés `http://`, lien vide `rapportsexecutionloifinances`, entrées `test` visibles dans le plan du site, et erreurs JavaScript dans la console au chargement.
- **Profils réels masqués :** 7 profils utiles existent dans le menu déroulant *Accès personnalisés* (`Contribuable`, `Entreprise`, `Fonctionnaire`, `Collectivité`, `Ordonnateur`, `DRH d'une administration`, `Client de la banque TGR`), mais sont peu visibles.

---

## 2. Synthèse : Ce qu'on garde, supprime et ajoute

### Ce qu'on GARDE (éléments sensibles et institutionnels)
- **Protocole d'identité trilingue** dans l'en-tête (Arabe `الخزينة العامة للمملكة`, Amazigh/Tifinagh, Français *Trésorerie Générale du Royaume*) via un emblème SVG local propre.
- **Ton sobre, institutionnel et neutre** inspirant confiance pour une administration des finances publiques.
- **Segmentation par profils usagers** (*Citoyens / Contribuables*, *Entreprises*, *Fonctionnaires*, *Collectivités territoriales*, avec sous-accès pour ordonnateurs / banque TGR).
- **Accès rapides à forte valeur :** *Paiement en ligne*, *Avis d'imposition*, *Quittances*, *Bulletins mensuels de statistiques*, *Documentation et publications*, *Charte Iltizam*, coordonnées officielles de Rabat.
- **Cloisonnement strict de la démo :** mention visible **« Prototype non officiel - exercice interne »** et état clairement signalé pour tout parcours privé/externe (connexion, paiement, réclamation).

### Ce qu'on SUPPRIME ou CORRIGE
- Badges Adobe Flash Player / Acrobat Reader, copyright 2015, bannière Covid-19, entrées `test`.
- Colonne latérale surchargée de 15+ bannières images ; les portails partenaires (*Marchés Publics*, *GID*, *Observatoire*, *FONDAFIP*, *Maroc.ma*) sont regroupés proprement dans une section dédiée **Portails partenaires**.
- Doublons visuels et images contenant du texte non lisible par les lecteurs d'écran.

### Ce qu'on AJOUTE pour 2026 (100 % front-end React)
- **Recherche globale mise en avant** + **catalogue Documentation & Publications** avec recherche locale instantanée, filtres combinés (catégorie, année) et téléchargement de démonstration.
- **Sélecteur de profil interactif** filtrant les démarches pertinentes en un clic.
- **Chiffres clés des finances publiques** (extraits fictifs inspirés du bulletin mensuel) pour rendre l'information immédiatement lisible.
- **Accessibilité native :** liens d'évitement (*Aller au contenu*), hiérarchie `h1`–`h3`, landmarks HTML5, contraste WCAG AA, navigation clavier complète et sélecteur de taille de texte accessible.
- **Modale / bandeau d'information démo** non bloquant lors du clic sur un téléservice hors périmètre.

---

## 3. Deux directions de design distinctes

### Proposition 1 — « Institutionnel Éditorial »
- **Esprit :** Autorité publique classique, clarté éditoriale, hiérarchie documentaire rassurante.
- **Style :** Bleu marine/ardoise profond + terre cuite marocain en accent + fond papier clair ; titres serif + corps sans-serif haute lisibilité.
- **Structure :**
  - En-tête institutionnel + barre de navigation structurée + barre de recherche intégrée.
  - Hero éditorial présentant la mission de la TGR et un panneau latéral d'accès rapides.
  - Sections structurées en 2 colonnes (Actualités à la une + Bulletin mensuel & chiffres clés).
  - **Documentation & Publications :** liste structurée avec **sidebar de filtres fixe à gauche**.

### Proposition 2 — « Portail Services & Bento »
- **Esprit :** E-gouvernement moderne 2026, orienté action immédiate et parcours usager.
- **Style :** Vert émeraude institutionnel + accents sable/or + surfaces modulaires aérées ; typographie sans-serif géométrique et chiffres tabulaires.
- **Structure :**
  - En-tête compact sticky + hero centré autour d'une **barre de recherche rapide** et d'intentions fréquentes.
  - **Sélecteur de profil interactif** (onglets *Citoyen*, *Entreprise*, *Fonctionnaire*, *Collectivité*) mettant à jour dynamiquement une **grille Bento** de démarches.
  - **Documentation & Publications :** **grille de cartes** avec barre de filtres horizontale en haut (puces rapides) et **panneau latéral de détails (drawer)** avant téléchargement démo.
