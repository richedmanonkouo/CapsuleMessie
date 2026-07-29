# Capsule Temporelle — Notre ciel

Une constellation personnelle : chaque souvenir est une étoile, terne et
verrouillée jusqu'à sa date, puis elle s'illumine en or et rejoint la
constellation qui grandit avec le temps.

Stack : Next.js (App Router) + PostgreSQL + Vercel.

## 1. Installer

```bash
npm install
```

## 2. Base de données

Crée une base PostgreSQL (le plus simple : [Neon](https://neon.tech) ou
[Vercel Postgres](https://vercel.com/storage/postgres), gratuits pour ce
volume). Récupère l'URL de connexion.

Copie `.env.example` en `.env` et remplis :

```
DATABASE_URL=postgres://...
ACCESS_CODE=le-code-que-tu-veux
```

Puis initialise le schéma :

```bash
npm run init-db
```

## 3. Personnaliser les souvenirs

Ouvre `scripts/seed.ts` et remplace le tableau `capsules` par vos vrais
souvenirs : titre, message, date de déblocage, et une position `x`/`y`
(en %) sur le ciel. Étale les dates dans le temps — c'est ce qui fait
grandir la constellation petit à petit plutôt que tout révéler d'un coup.

Tu peux aussi ajouter une `mediaUrl` (lien vers une photo hébergée, par
exemple sur un compte imgur ou cloudinary gratuit).

Insère-les :

```bash
npm run seed
```

Tu peux relancer `seed` plus tard avec de nouvelles capsules pour prolonger
la surprise dans le temps — pense juste à vider la table ou changer les
titres si tu ne veux pas de doublons.

## 4. Tester en local

```bash
npm run dev
```

Va sur `http://localhost:3000` — tu seras redirigé vers `/unlock`, entre le
code défini dans `.env`.

## 5. Déployer sur Vercel

```bash
npx vercel
```

Puis dans les réglages du projet sur vercel.com → **Environment Variables**,
ajoute `DATABASE_URL` et `ACCESS_CODE` (les mêmes que dans ton `.env`).

Redeploie, et envoie-lui simplement l'URL + le code d'accès. 🌌

## Comment ça marche

- Chaque capsule a une `unlock_date`. Le serveur (jamais le client) décide
  si elle est débloquée en comparant à la date du jour — impossible de
  tricher en inspectant le JS.
- Les étoiles débloquées, dans leur ordre de déblocage, sont reliées par
  des lignes fines : la constellation se dessine toute seule au fil des
  mois.
- L'accès est protégé par un simple code partagé (cookie + middleware),
  pas un vrai compte — volontairement simple pour un site privé à deux.

## Pour aller plus loin

- Ajouter un vrai upload de photos (ex. Vercel Blob ou Cloudinary) plutôt
  que des liens externes.
- Ajouter une notification email quand une nouvelle capsule se débloque
  (ex. avec Resend).
- Lui permettre de répondre à une capsule (nouvelle table `replies`).
