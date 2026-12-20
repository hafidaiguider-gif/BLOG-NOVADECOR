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
- **Cible audience américaine (US) exclusive — règle permanente :** `novadecorusa.com` cible exclusivement une audience américaine. En conséquence, pour chaque article :
  - **Rédaction, titres et métadonnées** (SEO Title, Meta Description, Alt Text, Caption, Description, FAQ, tags) exclusivement en anglais américain naturel — orthographe US (`color` pas `colour`, `center` pas `centre`, `gray` pas `grey`) et vocabulaire déco américain usuel (`countertop`, `faucet`, `entryway`, `throw blanket`, `hardwood floor`, `pendant light`, `baseboard`, `closet`, plutôt que leurs équivalents britanniques/canadiens/internationaux).
  - **Mesures et références** en pouces/pieds (`inches`/`feet`) quand une dimension est mentionnée (jamais en cm/m), et toute référence d'aménagement, de style ou d'ambiance doit correspondre à des intérieurs américains typiques (pas de référence à un contexte non-US).
  - Cette règle s'applique en plus de, et sans jamais assouplir, la charte graphique **Warm Minimalist** (palette `#3D2E24` et tons chauds, section 3), la compression WebP obligatoire (`method=6 -quality 75`), l'anti-répétition stricte (`media-log.json`) et l'interdiction absolue de texte/logo/watermark sur les images.
- **Exclusion permanente du brouillon #1197** (*Warm Minimalist Living Room Ideas: How to Create a Cozy, Clutter-Free Space on Any Budget*) : ancien brouillon de test datant de la création du blog. Il doit être **totalement ignoré** dans toutes les opérations futures — ne jamais le lister comme article à traiter, ne jamais le modifier (contenu, images, tags, métadonnées, statut), ne jamais lui générer ou lui assigner d'images, ne jamais le publier ni le programmer, et ne jamais créer de lien interne (live ou `LINK-PENDING`) pointant vers lui. L'exclure systématiquement de toute liste de brouillons produite pour l'utilisateur, sauf demande explicite de le voir apparaître.

## 2. Exigences SEO & Rank Math (Audit obligatoire avant validation)
- **Scores cibles :** Score SEO >= 90 et Score Rank Math >= 80. Remplis tous les champs Rank Math et corrige tout point bloquant jusqu'à atteindre ces seuils avant de conclure.
  - Le « Score SEO >= 90 » est le score d'une checklist interne basée sur les règles SEO de ce skill ; afficher le détail ✅/❌ de chaque critère et le total dans le rapport final.
  - Après création de l'article, essayer de lire `rank_math_seo_score` via l'API. S'il n'est pas lisible, le signaler et demander de vérifier le score directement dans l'éditeur Rank Math.
- **Mots-clés :** remplir le focus keyword ainsi que 2 à 4 mots-clés secondaires.
- **SEO Title :** strictement moins de 60 caractères, focus keyword placé en début de titre, incluant un chiffre, un power word et un mot à sentiment.
- **Meta Description :** strictement moins de 160 caractères, engageante, incluant le focus keyword.
- **Slug URL :** court, propre, en minuscules séparées par des tirets, sans mots vides (stop words), incluant le focus keyword.
- **Structure & Densité :**
  - Un seul `H1` ; hiérarchie de titres stricte `H1` → `H2` → `H3` (jamais sauter de niveau, ex. `H2` → `H4`).
  - Inclure une table des matières et des paragraphes courts.
  - Focus keyword présent dans le SEO Title, le slug, les 100 premiers mots de l'introduction et au moins un `H2`.
  - Densité du focus keyword entre **0,8 % et 1,5 % maximum** (`(occurrences du focus keyword / nombre total de mots) * 100`).
- **Maillage & FAQ :**
  - Inclure **2 à 3 liens internes** pertinents vers des articles ou catégories déjà publiés sur le site (vérifiés en 200 OK ; jamais de 404 ni de brouillon). S'il n'y a pas assez d'articles publiés pour le maillage, lier vers les catégories publiées et le signaler.
  - Inclure **au moins 1 lien externe** fiable avec `target="_blank" rel="noopener"`.
  - Terminer par une section **FAQ** de 3 à 5 questions structurées, avec le bloc FAQ de Rank Math (schema), sans ajouter de nouveau plugin.

## 3. SEO Rank Math (Obligatoire à chaque article)
Ces règles sont strictes et s'appliquent automatiquement à chaque nouvel article rédigé ou publié. En cas de divergence avec les chiffres de la section 2 ci-dessus, **ces valeurs-ci font foi** (plus strictes).
- **Title (`rank_math_title`) :** <= 55 caractères (<= 560 px estimés), clair et sans « & » (toujours écrire « and »).
- **Meta Description (`rank_math_description`) :** entre 125 et 145 caractères (<= 880 px estimés), engageante pour un public US, sans « & ».
- **Focus Keyword (`rank_math_focus_keyword`) :** unique par article — avant de le définir, vérifier qu'il ne fait pas doublon ou cannibalisation avec un mot-clé déjà utilisé sur la Homepage (ID 787), Room Makeover (ID 1698) ou un autre article publié.
- **Permalien (slug) :** ne jamais modifier le permalien d'une page ou d'un article déjà publié/indexé sans l'accord explicite de l'utilisateur (risque de 404).
- **Encodage :** zéro double-encodage HTML (`&amp;amp;`) — vérifier le HTML rendu (balise `<title>` et meta description) après chaque publication/mise à jour.
- **Sécurité :** ne jamais toucher au brouillon **#1197** ni au CSS/design global du site sans validation explicite préalable de l'utilisateur.

## 4. Workflow & Règles strictes pour les Images (100 % autonome, WebP, Zéro Texte, Zéro Répétition)
Ce workflow est entièrement autonome : les images ne sont plus générées ni envoyées manuellement par l'utilisateur. Le skill les récupère/génère lui-même via API, les traite et les met en ligne de bout en bout.

- **Étape 0 — Vérification de la clé API :** Avant toute génération, vérifier dans `.env`, dans cet ordre de priorité : `GEMINI_API_KEY` (modèle `gemini-2.5-flash-image`, « Nano Banana »), puis `OPENAI_API_KEY` (modèle `gpt-image-1`), puis `PIXABAY_API_KEY` (photos stock réelles via l'API Pixabay). **Si aucune des trois clés n'est présente, s'arrêter et demander à l'utilisateur d'en ajouter une dans `.env` avant de continuer** — ne jamais revenir silencieusement à un envoi manuel d'images.
- **Étape 1 — Prompts / Requêtes :** Rédiger, pour chaque image (1 Featured Image + 3 à 5 images internes alignées avec chaque section), un repère numéroté + emplacement, et :
  - pour Gemini/OpenAI : un `prompt` de génération au format **16:9**, style Warm Minimalist, photoréaliste, sans personne reconnaissable, avec des angles variés (vue large, détail de matière, coin de pièce), **sans aucun texte, logo, watermark ou étiquette incrusté sur l'image** ;
  - pour Pixabay : une `query` de recherche en anglais ciblant une scène Warm Minimalist plausible (ex. `"entryway console table neutral"`), sachant que Pixabay ne garantit pas une image sans texte ni watermark — un contrôle visuel reste obligatoire à l'étape 3.
  Consulter `media-log.json` *avant* de rédiger les prompts/requêtes pour varier volontairement les angles, compositions et éléments décoratifs par rapport aux images déjà utilisées.
- **Respect strict de la charte graphique NovaDecor (Warm Minimalist) — obligatoire pour chaque image, Featured et internes :**
  - **Palette obligatoire :** tons chauds et naturels uniquement — beige, crème, lin, bois clair / chêne naturel, pierre / travertin, touches terre cuite ou marron chaud (`#3D2E24`).
  - **Ambiance et esthétique :** lumière naturelle douce et apaisante, espaces épurés, rangés et chaleureux.
  - **Rejets obligatoires avant upload**, même si le sujet correspond parfaitement au mot-clé recherché : toute photo aux tons froids/gris-bleutés dominants, aux tons noirs/sombres agressifs, aux couleurs vives ou criardes, au style industriel froid, ou au décor encombré/non-minimaliste. Relancer la recherche Pixabay avec une autre requête plutôt que d'accepter un compromis sur la palette.
- **Étape 2 — Génération/Récupération + traitement automatique (non-skippable) :** Appeler `scripts/generate-images.js` avec ces prompts/requêtes :
  ```
  node --env-file=.env scripts/generate-images.js <prompts.json> --out-dir <dossier-temporaire>
  ```
  Le script choisit automatiquement Gemini, OpenAI ou Pixabay selon la clé disponible (ou `--source` pour forcer), génère/télécharge chaque image, puis **applique systématiquement et sans exception, pour chaque image quelle que soit sa source**, le pipeline d'harmonisation Warm Minimalist (recadrage intelligent sans déformation, harmonisation des tons chauds/neutres beige · chêne clair · travertine, netteté, export WebP optimisé) et produit directement les fichiers finaux en **1600×900** (Featured Image) ou **1200×675** (images internes) — cette étape fait partie du script lui-même, elle ne peut pas être oubliée ni sautée. Vérifier que le nombre d'images reçues correspond bien aux prompts/requêtes envoyés avant de continuer ; en cas d'échec sur une image, relancer uniquement celle-ci.
- **Étape 3 — Contrôle & Upload :**
  1. Inspecter visuellement chaque image produite et **rejeter/relancer toute image contenant un texte, un logo ou un watermark visible** (seul contrôle que le script ne peut pas garantir lui-même pour les images Pixabay).
  2. Renommer chaque fichier en minuscules avec des tirets et des mots-clés descriptifs (jamais de nom générique type `image_123.png`).
  3. Rédiger des métadonnées distinctes, naturelles et non répétitives (sans copier-coller identique ni keyword stuffing) pour les 4 champs : **Title**, **Alt Text**, **Caption** et **Description**. Le focus keyword doit apparaître dans l'Alt Text de la **Featured Image uniquement** ; les Alt Text des images internes restent descriptifs mais sans le focus keyword.
  4. Uploader sur WordPress, insérer les images internes à leur emplacement prévu, et assigner la **Featured Image** à l'article.
  5. Relire chaque média après upload pour vérifier que les 4 champs (Title, Alt, Caption, Description) sont bien enregistrés.
- **Anti-répétition strict (`media-log.json`) :**
  - Maintenir et consulter `.claude/skills/novadecor-seo-article/media-log.json` (structure : `{"images": [{"filename": "", "topic": "", "dimensions": "", "wp_media_id": null, "article": "", "date_used": "", "prompt": ""}]}`).
  - Vérifier ce fichier avant chaque article pour garantir **zéro répétition d'image** d'un article ou d'une section à l'autre, et éviter aussi les scènes trop similaires entre elles.
  - Enregistrer une nouvelle entrée complète (y compris le champ `prompt` utilisé) pour chaque image générée et uploadée.
  - **Distinction Featured Image / 1ʳᵉ image interne :** au sein d'un même article, la 1ʳᵉ image interne ne doit jamais montrer la même scène, le même angle ou une composition quasi identique à la Featured Image. Les 5 images d'un article doivent chacune présenter un angle ou une scène visuellement distincte des 4 autres (pas seulement vis-à-vis des articles précédents).
- **Compression WebP obligatoire :** le pipeline d'harmonisation (`scripts/generate-images.js`, fonction `harmonizeAndEncode`) encode systématiquement en `-define webp:method=6 -quality 75` (effort de compression maximal, qualité 75) plutôt qu'une qualité 85+ par défaut, pour garder chaque image légère et rapide à charger sans perte visible de netteté ni d'aspect warm minimalist. Ne jamais revenir à une qualité plus haute « pour plus de sécurité » : vérifier plutôt le poids final de chaque fichier (cible indicative : quelques dizaines de Ko, très en dessous de 200 Ko) et l'absence de défaut visuel avant upload.

## 5. Calendrier de publication (Mardi / Jeudi / Samedi)
- Planifier les publications à raison de **3 jours par semaine**, selon la cadence fixe : **Mardi, Jeudi et Samedi** (alignée sur l'audience US).
- Calculer automatiquement les dates à partir de la date de début fournie, en respectant strictement l'ordre Mardi / Jeudi / Samedi. Si la date de début fournie n'est pas elle-même un Mardi, Jeudi ou Samedi, commencer au prochain de ces jours.
- Heure de publication : 8:00 AM heure de New York (`America/New_York`) ; vérifier le fuseau horaire configuré dans WordPress et convertir si besoin (heure d'été/hiver US).
- Statut : toujours **Brouillon**, avec la date/heure calculée déjà enregistrée sur l'article. Ne jamais publier ni planifier (statut programmé) soi-même.
- Vérifier les articles déjà planifiés avant de choisir une date, pour ne jamais placer deux articles le même jour.

## 6. Contraintes techniques WordPress
- Ne jamais installer de nouveaux plugins WordPress ni ajouter de scripts lourds ralentissant le site.
- Ne modifier aucun média, page ou catégorie déjà finalisé sans instruction explicite.
- **Statut/date : basculement spontané `draft` → `future` (confirmé récurrent sur ce site) :** un brouillon dont la date est désormais passée peut basculer silencieusement en `future` avec une toute nouvelle date, **même sans aucune écriture de ma part** depuis la dernière vérification (confirmé à plusieurs reprises, y compris plusieurs heures après la dernière modification). Ce site expose des namespaces REST `mwai` (AI Engine) et plusieurs `hostinger-*` avec leurs propres endpoints de cron ; l'origine exacte n'est pas confirmée mais le correctif opérationnel l'est : **vérifier par un GET le statut/la date de tout brouillon concerné en DÉBUT de chaque session de travail dessus (pas seulement après une écriture)**, toujours renvoyer explicitement `status` et `date_gmt` lors de toute mise à jour (`POST /wp-json/wp/v2/posts/<id>`), **PUIS relire par un GET séparé juste après** pour confirmer, et corriger immédiatement (`{"status":"draft","date_gmt":"<date d'origine>"}`) si un écart est constaté — avant de considérer la tâche terminée.
- **Style des légendes d'image (`figcaption`) :** chaque bloc `wp:image` inséré doit porter, directement sur sa balise `<figcaption class="wp-element-caption">`, l'attribut `style="color:#3D2E24;opacity:1;filter:none;text-shadow:none;font-weight:400;"` (marron de la charte graphique, texte net, sans flou ni faible contraste, typographie claire/légère) — **continuer à l'appliquer sur chaque nouvelle image malgré le snippet global ci-dessous**, en garantie locale tant que le rendu site-wide n'est pas confirmé à 100 %.
  - **Snippet CSS global (complément, pas remplacement) :** un snippet `site-css` nommé « NovaDecor - Image Caption Style (Warm Minimalist) » a été créé et activé via l'API REST du plugin **Code Snippets** déjà installé sur le site (`/code-snippets/v1/snippets`, id 8), avec l'approbation explicite de l'utilisateur, pour couvrir aussi les `figcaption` des articles déjà publiés sans retoucher leur contenu. Il est enregistré `active: true` sans erreur signalée côté plugin, **mais son rendu effectif sur le front-end n'a pas pu être confirmé** (recherche du texte exact de la règle absente du HTML de plusieurs pages publiées testées juste après activation) ; cause possible : délai de régénération interne au plugin, scope `site-css` nécessitant un déclencheur non accessible en REST, ou autre spécificité de cette installation. Alternative manuelle garantie, à coller dans **Apparence → Personnaliser → CSS additionnel** si besoin de confirmer/forcer l'effet :
    ```css
    .wp-block-image figcaption,
    figure.wp-block-image figcaption {
        color: #3D2E24 !important;
        opacity: 1 !important;
        filter: none !important;
        text-shadow: none !important;
        font-weight: 400;
    }
    ```

## 7. Rapport final (à chaque article)
À la fin de chaque article, fournir un rapport complet comprenant :
- Le lien du brouillon et la date de publication prévue.
- Le score de la checklist SEO interne, avec le détail ✅/❌ par critère.
- Le score Rank Math (ou la mention explicite qu'il n'a pas pu être lu via l'API, avec demande de vérification manuelle).
- La liste des images (nom de fichier, dimensions, Title, Alt, Caption).
- Les liens internes et externes utilisés.
- Une vérification point par point de la section « Erreurs à ne jamais répéter » ci-dessous.
- Si une nouvelle erreur est signalée, proposer de l'ajouter à cette liste.

## 8. Erreurs à ne jamais répéter
- SEO Title > 55 caractères, Meta Description hors de la fourchette 125–145 caractères, ou présence du caractère « & » dans l'un des deux (voir section 3).
- Focus keyword identique ou quasi-identique (cannibalisation) à celui d'une autre page/article déjà publié, sans vérification préalable.
- Focus keyword absent du SEO Title, du slug, des 100 premiers mots ou d'un `H2`.
- Densité du mot-clé supérieure à 1,5 % (keyword stuffing).
- Liens internes cassés (404) ou pointant vers des brouillons.
- Absence de section FAQ ou saut de niveau de titre (`H2` → `H4`).
- Upload de PNG/JPG non convertis en WebP ou noms de fichiers génériques (`image_123.png`, `Design-sans-titre.webp`).
- Images contenant du texte, un logo ou un watermark.
- Réutilisation d'une image déjà enregistrée dans `media-log.json`, ou scène trop similaire à une image existante.
- Champs Title, Alt Text, Caption ou Description laissés vides ou copiés à l'identique mot pour mot.
- Oubli d'assigner l'auteure **Juliana Miller** ou la bonne catégorie.
- Lancer `generate-images.js` sans avoir vérifié qu'une clé API (`GEMINI_API_KEY`, `OPENAI_API_KEY` ou `PIXABAY_API_KEY`) est bien présente dans `.env`.
- Enregistrer une image dans `media-log.json` sans son champ `prompt`.
- Sauter ou contourner l'étape d'harmonisation/recadrage/export WebP du script, ou uploader une image Pixabay sans l'avoir contrôlée visuellement pour un texte/logo/watermark résiduel.
- 1ʳᵉ image interne identique ou visuellement trop proche de la Featured Image (même scène, même angle).
- Orthographe britannique/internationale (`colour`, `centre`, `grey`...), vocabulaire déco non-américain, ou mesures en cm/m au lieu de pouces/pieds.
- Lister, modifier, publier ou lier vers le brouillon de test **#1197** (*Warm Minimalist Living Room Ideas: How to Create a Cozy, Clutter-Free Space on Any Budget*) — à ignorer totalement et systématiquement.
- Mettre à jour un article programmé dans le futur sans renvoyer explicitement `status`/`date_gmt` **et sans relire le résultat par un GET séparé juste après** : renvoyer ces champs ne suffit pas toujours à empêcher un basculement silencieux de `draft` vers `future` sur ce site, et ce basculement a aussi été observé **sans aucun appel d'écriture de ma part** (confirmé à plusieurs reprises), ce qui pointe vers un processus périodique indépendant (probablement lié aux plugins `mwai`/AI Engine ou Hostinger AI Assistant détectés dans les namespaces REST du site, ou à un wp-cron similaire) qui reprogramme un brouillon à date passée vers un nouveau créneau futur. Conséquence pratique : **vérifier par une lecture GET fraîche le statut/la date de chaque brouillon concerné en DÉBUT de toute session de travail sur un article existant, en plus d'après chaque écriture**, et corriger immédiatement (`status: "draft"` + `date_gmt` d'origine) si un écart est constaté, avant de faire quoi que ce soit d'autre sur ce brouillon.
- Encoder une image WebP à une qualité élevée (> 75) « par défaut », produisant un fichier plus lourd que nécessaire sans gain visible de netteté.
- Insérer un bloc `wp:image` dont le `<figcaption>` n'a pas le style inline `color:#3D2E24` (ou un style flou/faible contraste à la place).
- Focus keyword présent dans l'Alt Text d'une image interne plutôt que de la Featured Image uniquement.
- Image ne respectant pas la charte graphique Warm Minimalist (tons froids/gris-bleutés, sombres agressifs, criards, style industriel froid ou décor encombré) acceptée malgré une bonne correspondance au mot-clé.
