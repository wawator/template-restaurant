/* ============================================================
   main.js — Interactions du template vitrine restaurant
   ============================================================ */

'use strict';

/* --- Année courante dans le footer --- */
const anneeEl = document.getElementById('annee');
if (anneeEl) anneeEl.textContent = new Date().getFullYear();


/* --- Menu mobile (hamburger) --- */
(function () {
  const toggle = document.getElementById('menuToggle');
  const nav    = document.getElementById('navListe');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', function () {
    const ouvert = nav.classList.toggle('ouverte');
    toggle.classList.toggle('actif', ouvert);
    toggle.setAttribute('aria-expanded', String(ouvert));
  });

  nav.querySelectorAll('a').forEach(function (lien) {
    lien.addEventListener('click', function () {
      nav.classList.remove('ouverte');
      toggle.classList.remove('actif');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('ouverte')) {
      nav.classList.remove('ouverte');
      toggle.classList.remove('actif');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.focus();
    }
  });
}());


/* --- Date minimum = aujourd'hui sur le champ date --- */
(function () {
  const champDate = document.getElementById('date');
  if (!champDate) return;
  const aujourd = new Date();
  const annee   = aujourd.getFullYear();
  const mois    = String(aujourd.getMonth() + 1).padStart(2, '0');
  const jour    = String(aujourd.getDate()).padStart(2, '0');
  champDate.min = `${annee}-${mois}-${jour}`;
}());


/* --- Soumission formulaire Formspree (AJAX) --- */
(function () {
  const form   = document.getElementById('contactForm');
  const succes = document.getElementById('formSucces');
  if (!form) return;

  form.addEventListener('submit', async function (e) {
    e.preventDefault();

    const btn = form.querySelector('[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'Envoi en cours…';

    try {
      const reponse = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });

      if (reponse.ok) {
        form.reset();
        if (succes) {
          succes.style.display = 'block';
          succes.focus();
        }
      } else {
        alert('Une erreur est survenue. Veuillez nous appeler directement.');
      }
    } catch {
      alert('Problème de connexion. Veuillez nous appeler directement.');
    } finally {
      btn.disabled = false;
      btn.textContent = 'Envoyer ma demande';
    }
  });
}());


/* --- Lien actif dans la navigation selon la section visible --- */
(function () {
  const sections = document.querySelectorAll('main section[id]');
  const liens    = document.querySelectorAll('.nav-liste a[href^="#"]');
  if (!sections.length || !liens.length) return;

  const observer = new IntersectionObserver(
    function (entrees) {
      entrees.forEach(function (entree) {
        if (!entree.isIntersecting) return;
        liens.forEach(function (lien) {
          lien.classList.toggle(
            'actif',
            lien.getAttribute('href') === '#' + entree.target.id
          );
        });
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );

  sections.forEach(function (section) { observer.observe(section); });
}());


/* --- Header transparent → opaque au scroll --- */
(function () {
  const header = document.getElementById('header');
  if (!header) return;

  // Le header est sombre dès le départ — on peut ajouter une classe
  // pour un effet de fondu si besoin dans le futur
  window.addEventListener('scroll', function () {
    header.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });
}());
