# Template vitrine — Restaurant / Café / Brasserie

Template HTML/CSS/JS statique, mobile-first, sans dépendances npm.  
Conçu pour les restaurants et bistrots de Touraine par **Edward Webdesign**.

---

## Structure du projet

```
template-restaurant/
├── index.html              Page unique (SPA)
├── css/
│   └── style.css           Styles + variables de personnalisation
├── js/
│   └── main.js             Menu mobile, formulaire AJAX, nav active, date min
├── assets/
│   ├── hero.jpg            (à fournir) Photo de fond hero
│   ├── logo.svg            (à fournir) Logo client
│   ├── og-image.jpg        (à fournir) Image Open Graph 1200×630
│   ├── favicon.svg         (à fournir) Favicon
│   ├── plat-*.jpg          (à fournir) Photos plats carte
│   └── galerie-*.jpg       (à fournir) Photos ambiance
├── README.md               Ce fichier
├── PERSONNALISATION.md     Checklist de mise à jour par client (12 étapes)
└── .gitignore
```

---

## Sections de la page

| Ancre | Contenu |
|---|---|
| `#hero` | Photo plein écran + accroche + CTA réservation + bandeau horaires |
| `#carte` | Carte du moment : entrées, plats, desserts avec photos et prix |
| `#horaires` | Tableau horaires semaine + infos pratiques (adresse, parking, groupes) |
| `#galerie` | Grille 5 photos ambiance (1 grande + 4 carrées) |
| `#temoignages` | 3 avis clients avec source (Google / TripAdvisor) |
| `#reservation` | Coordonnées + formulaire réservation (date, service, couverts, occasion) |

---

## Spécificités de ce template

**Design bistrot français moderne**
- Palette bordeaux foncé `#6B2737` + crème `#F9F4EC` + or `#C9A84C`
- Typographie serif élégante : Playfair Display (titres) + Cormorant Garamond (carte) + Lato (corps)
- Ornements typographiques `✦` pour les séparateurs de section

**Fonctionnalités métier**
- Carte du jour structurée en 3 catégories avec badges (Suggestion, Végétarien)
- Bandeau horaires fixé en bas du hero, visible immédiatement
- Formulaire de réservation avec champ date (min = aujourd'hui), service midi/soir, nombre de couverts et occasion
- Schema.org `Restaurant` intégré pour le référencement Google

**JS spécifique**
- Champ date : `min` automatiquement défini à la date du jour (fonctionne sur iOS Safari)
- Formulaire AJAX Formspree sans rechargement
- Menu mobile accessible (Échap pour fermer)

---

## Différences vs templates BTP / Électricien

| Point | BTP / Électricien | Restaurant |
|---|---|---|
| Palette | Chaud industriel / Bleu tech | Bordeaux + crème + or |
| Polices | Sans-serif (Oswald, Montserrat) | Serif élégant (Playfair, Cormorant) |
| Section spécifique | Services / Certifications | Carte du jour + Galerie + Horaires |
| Formulaire | Devis travaux | Réservation (date, service, couverts) |
| Schema.org | Non | Oui (`Restaurant`) |

---

## Personnalisation rapide

```css
:root {
  --couleur-bordeaux: #6B2737;   /* couleur principale */
  --couleur-or:       #C9A84C;   /* accents, ornements */
  --couleur-creme:    #F9F4EC;   /* fonds clairs */
  --couleur-brun:     #2A1A1A;   /* header, footer */
}
```

Voir **PERSONNALISATION.md** pour la checklist complète (12 étapes).

---

## Déploiement

Site **100% statique** — aucun serveur, aucun build.

| Hébergeur | Gratuit | Custom domain | HTTPS |
|---|---|---|---|
| GitHub Pages | ✅ | ✅ | ✅ |
| Netlify | ✅ | ✅ | ✅ |
| Infomaniak Sites | ✅ (basique) | ✅ | ✅ |

---

## Licence

Usage commercial réservé aux clients d'**Edward Webdesign**.  
Ne pas redistribuer sans autorisation.
