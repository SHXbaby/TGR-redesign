# Refonte Front-End du Portail TGR — Prototypes Non Officiels

> **Prototype non officiel - exercice interne**  
> Travail réalisé dans le cadre d'un exercice pratique de shadowing interne chez **Wonderful & Co** (Mission 01).  
> Ce dépôt est strictement **privé**. Il ne s'agit ni d'un projet officiel de la Trésorerie Générale du Royaume (TGR), ni d'une intervention sur le site réel (`https://www.tgr.gov.ma/wps/portal`). Aucune publication en ligne ni aucun déploiement public n'est autorisé.

---

## Objectif

Proposer **deux refontes front-end visuellement distinctes** couvrant le même périmètre public du portail de la **Trésorerie Générale du Royaume (TGR)**, développées en **React + Tailwind CSS + Vite** avec des données fictives locales (sans backend, API, authentification ou paiement réel).

---

## Structure du dépôt

```text
tgr-redesign/
├── README.md                  # Présentation du projet, choix UX/UI et instructions
├── .gitignore                 # Exclut node_modules/, dist/, fichiers locaux
├── docs/
│   └── J1-analyse-ux.md       # Audit UX/UI de l'existant (2015 → 2026) & directions de design
├── proposition-1/             # Concept 1 : « Institutionnel Éditorial » (projet Vite complet)
└── proposition-2/             # Concept 2 : « Portail Services & Bento » (projet Vite complet)
```

---

## Les deux directions de design

| Critère | `proposition-1` — Institutionnel Éditorial | `proposition-2` — Portail Services & Bento |
| :--- | :--- | :--- |
| **Positionnement** | Portail public sobre, éditorial et institutionnel | Hub numérique moderne, orienté tâches et profils |
| **Palette** | Bleu ardoise / marine institutionnel, accent terre cuite marocain, fond clair papier | Vert émeraude institutionnel, accents sable/or discret, cartes neutres aérées |
| **Typographie** | Titres éditoriaux serif + corps sans-serif lisible | Sans-serif géométrique moderne avec chiffres tabulaires |
| **Navigation & Accueil** | En-tête institutionnel classique, hero mission + accès rapides, grille éditoriale actualités & bulletins | En-tête compact sticky, recherche centrale type commande, sélecteur de profil interactif pilotant une grille Bento |
| **Documentation** | Liste/tableau structuré + barre latérale de filtres fixe (catégorie, année, type) | Grille de cartes + barre de filtres en haut + panneau latéral de prévisualisation |

---

## Pages couvertes (dans chaque proposition)

- **Accueil** : présentation institutionnelle, accès aux services publics (indiquant clairement l'état démo pour les parcours hors périmètre), actualités, chiffres clés et raccourcis partenaires.
- **Documentation et publications** : catalogue fictif local avec recherche instantanée, filtres par catégorie et par année, et téléchargement de démonstration.
- **Actualités** *(page facultative navigable)* : dépêches institutionnelles et filtres par thème.
- **FAQ & Informations pratiques** *(page facultative navigable)* : questions fréquentes en accordéon accessible et coordonnées officielles.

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
- **Planning :**
  - **J1 :** Analyse de l'existant, audit UX/accessibilité et définition des deux concepts (`docs/J1-analyse-ux.md`)
  - **J2 :** Développement et intégration de `proposition-1`
  - **J3 :** Développement et intégration de `proposition-2`
  - **J4 :** Tests (responsive, clavier, contraste, builds), documentation finale et présentation orale
