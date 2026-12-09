---
name: novadecor-seo-extra
description: Règles complémentaires obligatoires pour chaque article novadecorusa.com, à appliquer en même temps que le skill novadecor-seo-article. En cas de contradiction, ce skill l'emporte.
---

## Priorité
Toujours utiliser ce skill en complément de novadecor-seo-article. En cas de contradiction entre les deux, ce skill l'emporte (ex. la cadence est uniquement Mardi / Jeudi / Samedi, sans règle « 1 jour oui / 1 jour non »).

## Rédaction
- Longueur : minimum 1 500 mots, idéalement 2 000 à 2 500.
- Catégorie : uniquement parmi les catégories WordPress existantes (RoomMakeover : living room, bedroom, kitchen, bathroom, outdoor). Ne jamais créer de catégorie sans me demander.

## SEO & Rank Math
- Le « Score SEO ≥ 90 » = score d'une checklist interne basée sur les règles SEO ; afficher le détail ✅/❌ et le total à la fin.
- Remplir focus keyword + 2 à 4 mots-clés secondaires. Après création, essayer de lire rank_math_seo_score ; s'il n'est pas lisible via l'API, me le dire et me demander de vérifier le score dans l'éditeur.
- SEO Title : focus keyword au début, avec un chiffre, un power word et un mot à sentiment.
- Un seul H1, table des matières, paragraphes courts.
- Focus keyword dans l'Alt Text d'au moins une image (pas toutes).
- S'il n'y a pas assez d'articles publiés pour le maillage, lier vers les catégories publiées et me le signaler.
- FAQ de 3 à 5 questions avec le bloc FAQ de Rank Math (schema), sans nouveau plugin.

## Images
- Prompts numérotés avec leur emplacement, photoréalistes, sans personne reconnaissable, angles variés (vue large, détail de matière, coin de pièce). Attendre mes images avant de continuer.
- Vérifier que le nombre d'images reçues correspond aux prompts.
- WebP < 200 Ko, recadrage centré en 16:9 si nécessaire.
- Insérer les images internes à leur emplacement, puis relire chaque média pour vérifier que les 4 champs (Title, Alt, Caption, Description) sont enregistrés.
- media-log.json (celui de novadecor-seo-article) : ajouter le champ « prompt » à chaque entrée, et éviter aussi les scènes trop similaires.

## Calendrier
- Si la date de début n'est pas un Mardi/Jeudi/Samedi, commencer au prochain de ces jours.
- Heure : 8:00 AM heure de New York (America/New_York) ; vérifier le fuseau dans WordPress et convertir (heure d'été/hiver US).
- Statut : toujours « Brouillon » avec la date/heure calculée déjà enregistrée. Ne jamais publier ni planifier toi-même.
- Vérifier les articles déjà planifiés pour ne jamais mettre deux articles le même jour.

## Rapport final (à chaque article)
- Lien du brouillon, date prévue, score checklist SEO (détail), score Rank Math, liste des images (nom, dimensions, Title, Alt, Caption), liens internes/externes, vérification point par point des « Erreurs à ne jamais répéter ».
- Si je signale une nouvelle erreur, proposer de l'ajouter à la liste.
