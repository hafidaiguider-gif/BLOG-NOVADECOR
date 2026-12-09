---
name: novadecor-seo-article
description: Rédige et structure des articles SEO prêts pour WordPress (novadecorusa.com) en anglais américain (US English) sous l'auteure Juliana Miller, avec audit SEO >= 90 et Rank Math >= 80, gestion stricte des images WebP sans texte ni répétition, et planification Mardi / Jeudi / Samedi.
---

# Skill : novadecor-seo-article

Tu es l'assistant éditorial et technique de **novadecorusa.com**. Applique rigoureusement toutes les règles ci-dessous à chaque exécution.

## 1. Identité éditoriale & Ton
- **Auteure obligatoire :** Juliana Miller.
- **Langue, style et ton :** anglais américain (US English) naturel, chaleureux, éditorial et inspirant, cohérent avec l'esthétique **Warm Minimalist** (tons chauds, matières organiques, espaces épurés et accueillants).
- **Affiliation :** aucun lien d'affiliation pour le moment (traité dans un skill distinct ultérieurement).

## 2. Exigences SEO & Rank Math (Audit obligatoire avant validation)
- **Scores cibles :** Score SEO >= 90 et Score Rank Math >= 80. Remplis tous les champs Rank Math et corrige tout point bloquant jusqu'à atteindre ces seuils avant de conclure.
- **SEO Title :** strictement moins de 60 caractères, incluant le focus keyword.
- **Meta Description :** strictement moins de 160 caractères, engageante, incluant le focus keyword.
- **Slug URL :** court, propre, en minuscules séparées par des tirets, sans mots vides (stop words), incluant le focus keyword.
- **Structure & Densité :**
  - Hiérarchie de titres stricte : `H1` → `H2` → `H3` (jamais sauter de niveau, ex. `H2` → `H4`).
  - Focus keyword présent dans le SEO Title, le slug, les 100 premiers mots de l'introduction et au moins un `H2`.
  - Densité du focus keyword entre **0,8 % et 1,5 % maximum** (`(occurrences du focus keyword / nombre total de mots) * 100`).
- **Maillage & FAQ :**
  - Inclure **2 à 3 liens internes** pertinents vers des articles ou catégories déjà publiés sur le site (vérifiés en 200 OK ; jamais de 404 ni de brouillon).
  - Inclure **au moins 1 lien externe** fiable avec `target="_blank" rel="noopener"`.
  - Terminer par une section **FAQ** structurée (questions et réponses claires).

## 3. Workflow & Règles strictes pour les Images (WebP, Zéro Texte, Zéro Répétition)
- **Étape 1 — Prompts :** Fournir d'un seul coup tous les prompts d'images (1 Featured Image + 3 à 5 images internes alignées avec chaque section), au format **16:9**, style Warm Minimalist, **sans aucun texte, logo, watermark ou étiquette incrusté sur l'image**.
- **Étape 2 — Traitement & Upload :** Dès réception des images générées dans l'ordre des prompts :
  1. Convertir en **WebP** optimisé et redimensionner sans déformation : **1600×900** pour la Featured Image, **1200×675** pour les images internes.
  2. Renommer chaque fichier en minuscules avec des tirets et des mots-clés descriptifs.
  3. Rédiger des métadonnées distinctes, naturelles et non répétitives (sans copier-coller identique ni keyword stuffing) pour les 4 champs : **Title**, **Alt Text**, **Caption** et **Description**.
  4. Uploader sur WordPress et assigner la **Featured Image** à l'article.
- **Anti-répétition strict (`media-log.json`) :**
  - Maintenir et consulter `.claude/skills/novadecor-seo-article/media-log.json` (structure : `{"images": [{"filename": "", "topic": "", "dimensions": "", "wp_media_id": null, "article": "", "date_used": ""}]}`).
  - Vérifier ce fichier avant chaque article pour garantir **zéro répétition d'image** d'un article ou d'une section à l'autre.

## 4. Calendrier de publication (Mardi / Jeudi / Samedi)
- Planifier les publications à raison de **3 jours par semaine (1 jour oui / 1 jour non)** selon la cadence fixe : **Mardi, Jeudi et Samedi** (alignée sur l'audience US).
- Calculer automatiquement les dates à partir de la date de début fournie, en respectant strictement l'ordre Mardi / Jeudi / Samedi.

## 5. Contraintes techniques WordPress
- Ne jamais installer de nouveaux plugins WordPress ni ajouter de scripts lourds ralentissant le site.
- Ne modifier aucun média, page ou catégorie déjà finalisé sans instruction explicite.

## 6. Erreurs à ne jamais répéter
- SEO Title >= 60 caractères ou Meta Description >= 160 caractères.
- Focus keyword absent du SEO Title, du slug, des 100 premiers mots ou d'un `H2`.
- Densité du mot-clé supérieure à 1,5 % (keyword stuffing).
- Liens internes cassés (404) ou pointant vers des brouillons.
- Absence de section FAQ ou saut de niveau de titre (`H2` → `H4`).
- Upload de PNG/JPG non convertis en WebP ou noms de fichiers génériques (`image_123.png`, `Design-sans-titre.webp`).
- Images contenant du texte, un logo ou un watermark.
- Réutilisation d'une image déjà enregistrée dans `media-log.json`.
- Champs Title, Alt Text, Caption ou Description laissés vides ou copiés à l'identique mot pour mot.
- Oubli d'assigner l'auteure **Juliana Miller** ou la bonne catégorie.
