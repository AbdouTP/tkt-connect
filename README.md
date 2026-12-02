# tkt — T’inquiète, on est là.

Site de prévention pour les 15-25 ans : puff et vape, réseaux sociaux, tabac, cannabis, proto (ballons), alcool, jeux vidéo, jeux d’argent.
**Avant de dire oui, sache ce que ça fait vraiment.**

Pour chaque sujet, TKT explique pourquoi on commence, pourquoi ne pas y entrer, les idées reçues, et qui appeler. Une page regroupe tous les numéros d’aide avec, pour chacun, à quoi il sert et quand l’appeler.
Ce n’est ni un service d’écoute, ni une messagerie, ni une consultation.

C’est un site **100 % statique** : `npm run build` produit un dossier `out/` de fichiers HTML, CSS et JS.
Aucun serveur, aucune base de données, aucun compte.

Développé par ZenoDEV, avec l’aide et le soutien d’AMS.

---

## Mettre en ligne sur Netlify

### Option 1 : glisser-déposer (le plus rapide)

```bash
npm install
npm run build
```

Puis va sur **https://app.netlify.com/drop** et dépose le dossier **`out`** (pas le dossier du projet).
Le site est en ligne en quelques secondes sur une adresse en `.netlify.app`.

Connecte-toi (ou crée un compte gratuit) avant ou juste après : un site déposé sans compte est supprimé au bout d’une heure s’il n’est pas réclamé.

Pour mettre à jour : relance `npm run build`, puis dépose le nouveau dossier `out` dans l’onglet **Deploys** de ton site sur Netlify.

### Option 2 : depuis GitHub (mises à jour automatiques)

1. Mets le projet sur un dépôt GitHub (le `.gitignore` est prêt).
2. Sur Netlify : **Add new project → Import an existing project**, puis choisis le dépôt.
3. Ne change rien aux réglages : `netlify.toml` indique déjà la commande (`npm run build`), le dossier à publier (`out`) et la version de Node.

Ensuite, chaque `git push` reconstruit et remet le site en ligne tout seul.

### Option 3 : en ligne de commande

```bash
npm run build
npx netlify-cli deploy --prod --dir=out
```

### Nom de domaine

L’adresse du site (utilisée pour le sitemap et les aperçus sur les réseaux) est détectée automatiquement pendant un build sur Netlify (options 2 et 3).
Si tu construis sur ton ordinateur pour l’option 1, indique-la avant le build :

```bash
# macOS / Linux
NEXT_PUBLIC_SITE_URL=https://ton-site.netlify.app npm run build
```

ou mets `NEXT_PUBLIC_SITE_URL=https://ton-site.netlify.app` dans un fichier `.env.local` (voir `.env.example`).

---

## Travailler en local

Prérequis : Node.js 20.9 ou plus récent.

```bash
npm install
npm run dev          # http://localhost:3000, rechargement automatique
npm run build        # génère out/
npm run preview      # sert out/ comme en production, http://localhost:3000
```

---

## Modifier le contenu

Tout le contenu est dans **un seul fichier : `lib/content.ts`**.

- `HELPLINES` : les numéros (nom, numéro, horaires, prix, « c’est quoi », « appelle si… »).
- `TOPICS` : les 8 sujets (accroche, c’est quoi, la loi, pourquoi on commence, risques, idées reçues, signes, numéros, vidéo, sources).

Modifie le fichier, puis reconstruis le site (ou pousse sur GitHub avec l’option 2).

**Règle d’or : ne jamais ajouter un numéro, un organisme, un chiffre ou un lien sans l’avoir vérifié sur le site officiel.**
Les numéros, horaires et sources actuels ont été vérifiés le 27/11/2026 (Santé publique France et ses services
Drogues / Alcool / Tabac / Joueurs Info Service et Écoute Cannabis, Fil Santé Jeunes, e-Enfance / 3018, 3114, 119,
service-public.gouv.fr, sante.fr, ARS, OMS).

### Les vidéos

Chaque sujet peut avoir une vidéo (champ `video` avec l’identifiant YouTube). Ce sont des vidéos **officielles** de prévention :

| Sujet | Vidéo | Auteur |
| --- | --- | --- |
| Alcool | Appeler direct les secours si ton pote est en bad, c’est la base | Santé publique France |
| Proto | Le proto, c’est trop risqué d’en rire ! | Parlons Proto (ARS Hauts-de-France et Île-de-France) |
| Cannabis | L’avis de l’expert : cannabis et concentration (version LSF) | Santé publique France |
| Tabac | J’arrête de fumer, pour me sentir plus libre | Santé publique France |

Pas de vidéo vérifiée pour la puff, les réseaux sociaux, les jeux vidéo et les jeux d’argent : la place est prête,
il suffit d’ajouter `video: { youtubeId, title, author }` au sujet.

La vidéo se charge en mode « confidentialité renforcée » (`youtube-nocookie.com`), **seulement quand on clique dessus**.
Si tu ajoutes une vidéo d’un autre site, autorise son domaine dans `frame-src` du fichier `public/_headers`.

---

## Ce qu’il y a dedans

| Page | Contenu |
| --- | --- |
| `/` | Accueil : accroche avec les phrases qu’on entend en soirée, les 8 sujets, pourquoi en parler maintenant, les numéros principaux |
| `/sujets/` | Les 8 sujets |
| `/sujets/[slug]/` | C’est quoi, la loi, pourquoi on commence, pourquoi ne pas y entrer, idées reçues, vidéo, bons réflexes, signes, qui appeler, sources |
| `/numeros/` | Urgences (15, 112, 3114, 114, 119), puis chaque ligne d’aide expliquée : c’est quoi, quand appeler, horaires, prix, anonymat |
| `/a-propos/` | Ce qu’est TKT, d’où viennent les infos, confidentialité |

Sur toutes les pages : bandeau « Danger immédiat : 15 ou 112, idées noires : 3114 » et bouton « Parler à quelqu’un ».

---

## Technique

- Next.js 16 (App Router, export statique), React 19, TypeScript, Tailwind CSS 4, Lucide.
- Police Archivo variable, auto-hébergée via Fontsource : aucune requête vers Google.
- Sécurité : en-têtes HTTP dans `public/_headers` (Content Security Policy, `X-Frame-Options: DENY`, `nosniff`,
  `Referrer-Policy`, `Permissions-Policy`, HSTS), lus automatiquement par Netlify.
- Accessibilité : navigation clavier, focus visibles, lien d’évitement, `prefers-reduced-motion` respecté,
  contrastes AA, numéros cliquables.
- Vie privée : aucun compte, aucun cookie, aucune mesure d’audience. Rien n’est chargé depuis un autre site,
  sauf la vidéo YouTube quand on clique dessus.

### Arborescence

```
app/(site)/          pages
app/sitemap.ts       sitemap.xml        app/robots.ts   robots.txt
components/          interface (en-tête, pied de page, fiches numéros, vidéo, tuiles des sujets)
lib/content.ts       TOUT le contenu du site
public/_headers      en-têtes de sécurité pour Netlify
netlify.toml         réglages de build Netlify
```
