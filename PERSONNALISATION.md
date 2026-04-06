# Checklist de personnalisation — Template vitrine restaurant

Suivre ces étapes dans l'ordre pour mettre le template en production pour un nouveau client.

---

## 1. Variables CSS (`css/style.css`)

Modifier le bloc `:root` en haut du fichier :

| Variable | Description | Exemple |
|---|---|---|
| `--nom-restaurant` | Raison sociale | `"Café de la Mairie"` |
| `--sous-titre` | Accroche courte | `"Brasserie · Montbazon"` |
| `--ville` | Ville principale | `"Montbazon"` |
| `--region` | Région | `"Touraine, Indre-et-Loire"` |
| `--couleur-bordeaux` | Couleur principale | `#6B2737` (bordeaux) |
| `--couleur-or` | Couleur accent | `#C9A84C` (or chaud) |
| `--couleur-creme` | Fond clair | `#F9F4EC` |
| `--couleur-brun` | Header / footer | `#2A1A1A` |

---

## 2. HTML — Métadonnées SEO (`index.html`, lignes 9–20)

- [ ] `<title>` : nom restaurant + type + ville
- [ ] `<meta name="description">` : 140–160 caractères
- [ ] `<link rel="canonical">` : URL définitive
- [ ] `og:title`, `og:description`, `og:image`
- [ ] `assets/og-image.jpg` : photo appétissante 1200×630 px

### Schema.org (lignes 22–39) — important pour Google
- [ ] `"name"` : nom du restaurant
- [ ] `"description"` : courte description
- [ ] `"streetAddress"`, `"addressLocality"`, `"postalCode"`
- [ ] `"telephone"` : format `+33XXXXXXXXX`
- [ ] `"servesCuisine"` : type de cuisine
- [ ] `"priceRange"` : `€`, `€€` ou `€€€`
- [ ] `"openingHours"` : jours et horaires en format ISO

---

## 3. Header — Logo et nom

- [ ] `.logo-nom` : nom du restaurant
- [ ] `.logo-sous` : sous-titre (type de cuisine · ville)
- [ ] Logo image : décommenter `<img src="assets/logo.svg">`, supprimer le logo texte

---

## 4. Section Hero (`#hero`)

- [ ] `.hero-chapeau` : année de création + ville
- [ ] `.hero-titre` : nom du restaurant (peut être sur 1 ou 2 lignes)
- [ ] `.hero-accroche` : phrase d'ambiance, max 2 lignes
- [ ] Photo de fond : `assets/hero.jpg` (salle, plat ou terrasse, 1920×1080 min., lumière chaude)
- [ ] Bandeau horaires `.hero-horaires-inner` : adapter les jours, tranches horaires et numéro

---

## 5. Section Carte du jour (`#carte`)

- [ ] Adapter les 3 catégories (Entrées / Plats / Desserts) ou les renommer
- [ ] Supprimer une catégorie si non pertinente (ex. : carte courte = 1 catégorie)
- [ ] Pour chaque plat :
  - Nom du plat (`.plat-nom`)
  - Prix (`.plat-prix`)
  - Description (`.plat-desc`)
  - Badge : `suggestion`, `veggie`, ou supprimer le badge
- [ ] Remplacer les emojis `🍽️` par de vraies photos :
  - Format 3:2, JPEG optimisé < 150 Ko
  - `<img src="assets/plat-X.jpg" alt="Nom du plat" />`
- [ ] `.carte-note` : menus et tarifs mis en avant

---

## 6. Section Horaires & Infos (`#horaires`)

- [ ] Tableau horaires : adapter chaque `.horaires-ligne` (jours + services)
  - Ajouter la classe `.ferme` sur les lignes de fermeture
- [ ] Téléphone : `href="tel:+33XXXXXXXXX"` + texte affiché
- [ ] Adresse complète (rue, code postal, ville)
- [ ] Infos parking : distance, nb de places, payant/gratuit
- [ ] Infos groupes : capacité max, conditions de privatisation

---

## 7. Section Galerie (`#galerie`)

- [ ] Remplacer les 5 emojis `📷` par de vraies photos :
  - `<img src="assets/galerie-X.jpg" alt="description" />`
  - Photo 1 (grande, span 2 colonnes) : salle ou terrasse — 1200×675 px
  - Photos 2–5 : plats, comptoir, ambiance — 800×600 px
- [ ] Toutes les photos : JPEG optimisé < 150 Ko, lumière chaude

---

## 8. Section Témoignages (`#temoignages`)

- [ ] Remplacer par de vrais avis (avec accord clients)
- [ ] Adapter prénoms, villes, textes
- [ ] `.temoignage-source` : source réelle (Google, TripAdvisor…)
- [ ] Mettre à jour le nombre d'avis dans le sous-titre

---

## 9. Section Réservation/Contact (`#reservation`)

- [ ] Téléphone et email de contact
- [ ] Adresse complète
- [ ] Infos accès / parking
- [ ] **Formspree** : remplacer `FORMSPREE_ID` dans l'attribut `action`
- [ ] Adapter les options du `<select>` couverts si besoin (capacité max)
- [ ] Adapter les options occasion selon le positionnement du restaurant

---

## 10. Footer

- [ ] Nom du restaurant (`.footer-nom`)
- [ ] Slogan (`.footer-slogan`)
- [ ] Description courte (`.footer-desc`)
- [ ] Téléphone, email, adresse, horaires résumés
- [ ] **SIRET** : remplacer `000 000 000 00000`

---

## 11. Assets finaux à préparer

| Fichier | Taille conseillée | Usage |
|---|---|---|
| `assets/logo.svg` | — | Logo vectoriel |
| `assets/hero.jpg` | 1920×1080 px, < 400 Ko | Fond hero (photo chaleureuse) |
| `assets/og-image.jpg` | 1200×630 px, < 200 Ko | Partages réseaux sociaux |
| `assets/favicon.svg` | Vectoriel | Onglet navigateur |
| `assets/plat-1.jpg` … | 800×533 px (3:2), < 150 Ko | Photos plats |
| `assets/galerie-1.jpg` | 1200×675 px, < 200 Ko | Grande photo galerie |
| `assets/galerie-2.jpg` … | 800×600 px, < 150 Ko | Photos galerie (salle, ambiance) |

**Conseil photo** : préférer des photos avec lumière chaude, fond légèrement flou (profondeur de champ). Éviter les photos trop lumineuses ou froides qui cassent l'ambiance bistrot.

---

## 12. Vérifications avant mise en ligne

- [ ] Tester sur mobile — vérifier que le bandeau horaires hero est lisible
- [ ] Vérifier le champ date (min = aujourd'hui, fonctionne sur iOS Safari)
- [ ] Tester le formulaire Formspree avec un vrai envoi
- [ ] Vérifier le Schema.org avec : search.google.com/test/rich-results
- [ ] Valider le HTML : validator.w3.org
- [ ] Score Lighthouse Perf / SEO / Accessibilité > 90
- [ ] Ajouter dans Google Search Console + Google Business Profile après déploiement
