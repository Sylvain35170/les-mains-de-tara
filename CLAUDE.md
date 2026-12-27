# CLAUDE.md — Les Mains de Tara

Site vitrine d'une activité de massage bien-être (projet personnel, hors Orange : pas de charte Orange).

- **Stack** : HTML/CSS statique, sans build. Seul `site/` est publié.
- **Déploiement** : push sur `main` → GitHub Actions → GitHub Pages, sur https://les-mains-de-tara.fr (DNS OVH : 4 A GitHub sur `@`, CNAME `www` → `sylvain35170.github.io.`, MX et SPF OVH à conserver).
- **Liens** : toujours relatifs (`style.css`, jamais `/style.css`), valables avec ou sans domaine.
- **Dépôt public** : aucune donnée personnelle ni document de travail versionné. Les éléments bruts vont dans `input/` (gitignoré).
- **Vocabulaire** : bien-être et détente, aucune promesse thérapeutique.
- **Référence fonctionnelle** : https://saime-ton-bien-etre.fr (structure seulement ; textes et visuels propres au projet).
- **Indexation** : accueil ouvert à Google depuis le 2026-12-27 ; `mentions-legales.html` reste volontairement en noindex.
- **Search Console** : propriété `https://les-mains-de-tara.fr/`, validée par `site/googlece0bfba273bce1d4.html` : ne jamais supprimer ce fichier.
