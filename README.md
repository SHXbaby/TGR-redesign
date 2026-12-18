# Refonte Front-End du Portail TGR — Prototypes Non Officiels

> **Prototype non officiel - exercice interne**  
> Travail réalisé dans le cadre d'un exercice pratique de shadowing interne chez **Wonderful & Co** (Mission 01).  
> Ce dépôt est strictement **privé**. Il ne s'agit ni d'un projet officiel de la Trésorerie Générale du Royaume (TGR), ni d'une intervention sur le site réel (`https://www.tgr.gov.ma/wps/portal`). Aucune publication en ligne ni aucun déploiement public n'est autorisé. Partage réservé aux collaborateurs invités (*Settings → Collaborators*).

---

## Objectif

Proposer **deux refontes front-end visuellement distinctes** couvrant le même périmètre public du portail de la **Trésorerie Générale du Royaume (TGR)**, développées en **React + Tailwind CSS + Vite** avec des données locales de démonstration (sans backend, API, authentification ou paiement réel).

---

## Aperçus vérifiés — Proposition 1 (FR & Arabe RTL)

### Page d'accueil (Index FR) — Hero 50/50, carrousel 3 cartes & recherche vitrée
![Accueil Proposition 1 FR](proposition-1/screenshots/01-accueil-hero-fr.png)

### Accès rapides (visuels studio unifiés) & Repères et chiffres clés
| Services en ligne & 7 profils TGR | Repères & chiffres clés (Outfit Or) |
| :---: | :---: |
| ![Services en ligne](proposition-1/screenshots/02-services-et-profils-fr.png) | ![Repères et chiffres clés](proposition-1/screenshots/03-reperes-chiffres-cles-fr.png) |

### Transition dynamique (2 s) & Catalogue documentaire
| Écran de transition emblème TGR (2 s) | Documentation & publications (filtres locaux) |
| :---: | :---: |
| ![PageLoader emblème TGR](proposition-1/screenshots/07-pageloader-embleme-tgr.png) | ![Documentation](proposition-1/screenshots/05-documentation-catalogue-fr.png) |

### Expérience complète Arabe RTL (`Almarai` + `Tajawal`)
![Accueil Proposition 1 Arabe RTL](proposition-1/screenshots/06-accueil-hero-arabe-rtl.png)

| Services en ligne (Arabe RTL) | Réclamations & Annuaire régional (Arabe RTL) |
| :---: | :---: |
| ![Services Arabe RTL](proposition-1/screenshots/08-services-arabe-rtl.png) | ![Réclamations Arabe RTL](proposition-1/screenshots/10-reclamations-arabe-rtl.png) |

---

## Réalisations clés de `proposition-1`

- **Identité institutionnelle officielle respectée :** Logo trilingue officiel intact (`tgr-logo.png`, maintenu ancré à gauche même en mode Arabe RTL) + favicon carré dédié (`public/favicon.png`, 128×128). Palette souveraine : vert émeraude (`#0D4A38`), or (`#C59638`) et noir (`#111111`) sur fond blanc pur.
- **Hero 50/50 & micro-interactions :** En-tête `#F9FAF9` non figé fusionné au Hero (menus déroulants au clic sur le chevron), texte animé synchronisé à gauche, carrousel automatique 3 cartes à droite (défilement droite→gauche toutes les 5 s, pause au survol, aperçus latéraux ~10 %), barre de recherche flottante vitrée.
- **16 visuels studio cohérents :** Direction artistique unifiée (cyclorama gris clair, verre émeraude, blanc mat et or brossé) — zéro duplication d'image sur la page d'accueil.
- **Repères & chiffres clés :** Chiffres tabulaires or (`Outfit`), incrémentation fluide au défilement (`2,1 s`), cartes fixes au survol avec double ombre optimisée Chrome et barre inférieure vert souverain uni (`#0D4A38`), plus bouton circulaire dynamique **Téléservices** dans le rail flottant.
- **Écran de transition dynamique (`PageLoader.jsx`, 2 s) :** Voile blanc translucide (`rgba(255,255,255,0.8)`) laissant voir la page cible non cliquable pendant le tracé vectoriel de l'emblème TGR (étoile fixe, courbes franches sans points arrondis), effacement de l'emblème 100 ms avant le voile, déclenché à l'ouverture, entre chaque page et lors du changement de langue.
- **Refonte complète Arabe RTL :** Duo typographique **Almarai** (titres/navigation) + **Tajawal** (corps) avec mise à l'échelle CSS dédiée hors `@layer` Tailwind v4, suppression du `letter-spacing` pour préserver les ligatures arabes et traduction institutionnelle complète (`src/data/translations.js`).
- **Périmètre public enrichi :** 4 missions statutaires sous tutelle du Ministère de l'Économie et des Finances, *E-Services publics* (vérification QR, paiement multi-canal, suivi de virement en mode démo sécurisé), 5 guides bilingues FR/AR, guide *Réclamations*, annuaire régional filtrable (8 villes) et onglet *Formulaires*.

---

## Structure du dépôt

```text
tgr-redesign/
├── README.md                  # Présentation du projet, aperçus vérifiés et instructions
├── .gitignore                 # Exclut node_modules/, dist/, fichiers locaux
├── docs/
│   ├── report.pdf             # Rapport actualisé de réalisations (4 pages A4 minimalistes)
│   ├── report.html            # Source HTML/CSS du rapport A4
│   └── J1-analyse-ux.md       # Audit initial UX/UI (J1)
├── proposition-1/             # Concept 1 : « Institutionnel Éditorial » (Vite + FR/AR RTL + screenshots/)
└── proposition-2/             # Concept 2 : « Portail Services & Bento » (projet Vite indépendant)
```

---

## Les deux directions de design

| Critère | `proposition-1` — Institutionnel Éditorial *(abouti)* | `proposition-2` — Portail Services & Bento |
| :--- | :--- | :--- |
| **Positionnement** | Portail souverain épuré, éditorial, bilingue FR / Arabe RTL | Hub numérique orienté tâches, profils et grille Bento |
| **Palette** | Vert émeraude souverain (`#0D4A38`), or raffiné (`#C59638`), blanc pur & encre noire | Vert émeraude institutionnel, accents sable/or discret, cartes neutres aérées |
| **Typographie** | `Plus Jakarta Sans` (FR), `Almarai` + `Tajawal` (AR RTL), `Outfit` (chiffres clés) | Sans-serif géométrique moderne avec chiffres tabulaires |
| **Navigation & Accueil** | En-tête fusionné, Hero 50/50 + carrousel 3 cartes, recherche vitrée, transition emblème 2 s | En-tête compact, recherche centrale type commande, sélecteur de profil pilotant une grille Bento |
| **Documentation** | Catalogue filtrable (5 sections dont Formulaires, thématique, année, démo PDF) | Grille de cartes + barre de filtres en haut + panneau de prévisualisation |

---

## Lancer les prototypes en local

**Prérequis :** Node.js (LTS recommandé) et npm. Aucune configuration externe ni variable d'environnement n'est nécessaire.

### Proposition 1
```bash
cd proposition-1
npm install
npm run dev
```
Vérification du build de production :
```bash
npm run build
```

### Proposition 2
```bash
cd proposition-2
npm install
npm run dev
```
Vérification du build de production :
```bash
npm run build
```

---

## Suivi de mission (Shadowing / Mission 01)

- **Stagiaire :** Souhaib El Abidi
- **Mentor :** Jamal Saadoun (Aymane en copie des comptes rendus quotidiens)
- **Démarrage :** 16 décembre 2026
- **Rapport de réalisations :** [`docs/report.pdf`](docs/report.pdf)
