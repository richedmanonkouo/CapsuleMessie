import "dotenv/config";
import { Pool } from "pg";

// ─────────────────────────────────────────────────────────────────────────
// 👉 C'est ICI que tu personnalises tout. Remplace les capsules ci-dessous
// par vos vrais souvenirs, dates, et messages. position_x / position_y sont
// des pourcentages (0-100) qui placent l'étoile sur le ciel — évite de les
// coller toutes au même endroit pour un joli résultat visuel.
// ─────────────────────────────────────────────────────────────────────────

type Seed = {
  title: string;
  message: string;
  mediaUrl?: string;
  unlockDate: string; // 'YYYY-MM-DD'
  x: number;
  y: number;
  size?: number;
};

// Aujourd'hui (référence pour le déblocage) : 2026-07-29
// Début officiel de la relation : 2024-09-17
// 2 ans : 2026-09-17 (encore à venir → verrouillée)

const capsules: Seed[] = [
  {
    title: "Le jour où tout a commencé",
    message: "17 septembre. Une date que je n'oublierai jamais, parce que c'est le jour où j'ai décidé de te choisir, pour de vrai.",
    unlockDate: "2024-09-17",
    x: 8, y: 15, size: 1.4,
  },
  {
    title: "Les premiers messages",
    message: "On s'écrivait déjà comme si on se connaissait depuis toujours. Je relisais nos conversations en souriant tout seul.",
    unlockDate: "2024-09-25",
    x: 15, y: 35,
  },
  {
    title: "Notre premier vrai fou rire",
    message: "Celui qui n'en finissait plus. Je crois que c'est là que j'ai su que ce serait toi.",
    unlockDate: "2024-10-10",
    x: 22, y: 55,
  },
  {
    title: "Une soirée improvisée",
    message: "On n'avait rien prévu, et pourtant c'est resté l'une de mes plus belles soirées.",
    unlockDate: "2024-10-30",
    x: 30, y: 20,
  },
  {
    title: "Ta façon de rire",
    message: "Ce rire-là, un peu trop fort, que tu essaies toujours de cacher. Ne le cache jamais avec moi.",
    unlockDate: "2024-11-14",
    x: 12, y: 68,
  },
  {
    title: "Deux mois déjà",
    message: "Deux mois, et déjà l'impression que tu fais partie de mon quotidien depuis toujours.",
    unlockDate: "2024-11-30",
    x: 38, y: 42,
  },
  {
    title: "Trois mois ensemble",
    message: "Trois mois, et chaque jour continue de m'apprendre quelque chose de nouveau sur toi.",
    unlockDate: "2024-12-17",
    x: 45, y: 25, size: 1.2,
  },
  {
    title: "Notre première intimité",
    message: "Le premier d'une longue liste, j'espère. Merci d'avoir rendu cette journée encore plus belle.",
    unlockDate: "2024-09-28",
    x: 20, y: 80, size: 1.3,
  },
  {
    title: "Nouvelle année, avec toi",
    message: "Minuit approchait et la seule chose que je voulais, c'était être à tes côtés pour le compte à rebours. D'ailleurs on était ensemble, et c'était parfait à l'église.",
    unlockDate: "2025-01-01",
    x: 55, y: 15, size: 1.3,
  },
  {
    title: "Quatre mois",
    message: "Le temps passe vite quand on est bien. Et avec toi, je suis bien.",
    unlockDate: "2025-01-17",
    x: 60, y: 45,
  },
  {
    title: "Notre première Saint-Valentin",
    message: "Je n'ai jamais été très romantique sur le papier, mais avec toi ça vient naturellement.",
    unlockDate: "2025-02-14",
    x: 65, y: 65, size: 1.3,
  },
  {
    title: "Cinq mois",
    message: "Cinq mois et toujours cette petite excitation quand je sais que je vais te voir.",
    unlockDate: "2025-02-17",
    x: 10, y: 45,
  },
  {
    title: "Six mois — une demi-année",
    message: "Une demi-année déjà. Je repense à tout ce qu'on a vécu et je souris.",
    unlockDate: "2025-03-17",
    x: 48, y: 60, size: 1.3,
  },
  {
    title: "Une dispute, et une réconciliation",
    message: "On n'était pas d'accord, on s'est un peu heurtés, et puis on a trouvé le chemin l'un vers l'autre. C'est ça aussi, avancer ensemble.",
    unlockDate: "2025-04-05",
    x: 72, y: 30,
  },
  {
    title: "Sept mois",
    message: "Sept mois, et je découvre encore des petites choses qui me font t'aimer un peu plus.",
    unlockDate: "2025-04-17",
    x: 25, y: 12,
  },
  {
    title: "Un rêve qu'on a partagé",
    message: "On a parlé de l'avenir ce soir-là, sans pression, juste des envies. Ça m'a fait du bien de les partager avec toi.",
    unlockDate: "2025-05-17",
    x: 80, y: 50,
  },
  {
    title: "Neuf mois",
    message: "Neuf mois. Le genre de durée qui commence à ressembler à une vraie histoire.",
    unlockDate: "2025-06-17",
    x: 35, y: 70, size: 1.2,
  },
  {
    title: "Dix mois",
    message: "Dix mois, et je continue de choisir cette relation, chaque jour, sans hésiter.",
    unlockDate: "2025-07-17",
    x: 18, y: 58,
  },
  {
    title: "Onze mois",
    message: "On approche du premier anniversaire. Le temps a filé, mais chaque souvenir est resté intact.",
    unlockDate: "2025-08-17",
    x: 58, y: 78,
  },
  {
    title: "Un an ensemble",
    message: "Un an. Une année entière construite avec toi, pierre par pierre. Merci d'avoir été là.",
    unlockDate: "2025-09-17",
    x: 50, y: 40, size: 1.6,
  },
  {
    title: "Ton sourire du matin",
    message: "Même à moitié endormie, tu trouves toujours un sourire pour moi. Ce sont ces petits moments qui comptent le plus.",
    unlockDate: "2025-10-05",
    x: 5, y: 25,
  },
  {
    title: "Treize mois",
    message: "Après le grand cap de l'an 1, on continue, tranquillement, sûrement.",
    unlockDate: "2025-10-17",
    x: 68, y: 12,
  },
  {
    title: "Quatorze mois",
    message: "Il n'y a pas besoin d'occasion spéciale pour être heureux avec toi. Chaque mois en est une.",
    unlockDate: "2025-11-17",
    x: 42, y: 85,
  },
  {
    title: "Quinze mois",
    message: "Quinze mois de nous, et toujours cette même envie de te retrouver après une longue journée.",
    unlockDate: "2025-12-17",
    x: 85, y: 68,
  },
  {
    title: "Notre deuxième Noël",
    message: "Encore un Noël pas à tes côtés. Ainsi va la vie.",
    unlockDate: "2025-12-25",
    x: 28, y: 30, size: 1.3,
  },
  {
    title: "Une nouvelle année, encore ensemble",
    message: "Une année de plus commence, et je suis content de la commencer avec toi.",
    unlockDate: "2026-01-01",
    x: 62, y: 55, size: 1.3,
  },
  {
    title: "Seize mois",
    message: "Seize mois, et cette évidence tranquille que tu es devenue une part essentielle de ma vie.",
    unlockDate: "2026-01-17",
    x: 15, y: 75,
  },
  {
    title: "Notre deuxième Saint-Valentin",
    message: "Deuxième Saint-Valentin, et toujours la même chose : envie de te faire sentir aimée, aujourd'hui et tous les autres jours.",
    unlockDate: "2026-02-14",
    x: 78, y: 40, size: 1.3,
  },
  {
    title: "Dix-sept mois",
    message: "Dix-sept mois de patience, de tendresse, et d'apprentissage l'un envers l'autre.",
    unlockDate: "2026-02-17",
    x: 32, y: 18,
  },
  {
    title: "Un an et demi",
    message: "Un an et demi. La moitié d'une deuxième année déjà bien entamée. On continue d'écrire notre histoire.",
    unlockDate: "2026-03-17",
    x: 52, y: 22, size: 1.3,
  },
  {
    title: "Dix-neuf mois",
    message: "Chaque étape franchie me rend un peu plus certain de vouloir continuer ce chemin avec toi.",
    unlockDate: "2026-04-17",
    x: 92, y: 55,
  },
  {
    title: "Vingt mois",
    message: "Vingt mois, et cette tendresse qui ne s'use pas, qui s'approfondit au contraire.",
    unlockDate: "2026-05-17",
    x: 10, y: 50,
  },
  {
    title: "Vingt-et-un mois",
    message: "Un mois de plus ajouté à notre histoire. J'aime les compter, un par un.",
    unlockDate: "2026-06-17",
    x: 40, y: 65,
  },
  {
    title: "Une petite attention du quotidien",
    message: "Rien de grand ce jour-là, juste un geste simple de toi qui m'a touché plus que tu ne l'imagines.",
    unlockDate: "2026-06-25",
    x: 70, y: 75,
  },
  {
    title: "Vingt-deux mois",
    message: "On se rapproche des deux ans. Et cette idée me rend simplement heureux.",
    unlockDate: "2026-07-01",
    x: 25, y: 45,
  },
  {
    title: "Un souvenir tout récent",
    message: "Ce moment-là, il y a deux semaines, où on a ri ensemble comme au début. J'en ai besoin de plus, de ces moments-là.",
    unlockDate: "2026-07-15",
    x: 58, y: 32,
  },
  {
    title: "Aujourd'hui",
    message: "Un jour ordinaire sur le calendrier, mais avec toi, aucun jour ne l'est vraiment.",
    unlockDate: "2026-07-29",
    x: 48, y: 48, size: 1.4,
  },
  {
    title: "Vingt-trois mois",
    message: "On y est presque. Deux années qui se profilent, et l'envie d'y arriver ensemble.",
    unlockDate: "2026-08-05",
    x: 82, y: 15,
  },
  {
    title: "Un mois avant nos 2 ans",
    message: "Un mois avant notre deuxième anniversaire. Je repense à tout le chemin parcouru depuis le premier jour.",
    unlockDate: "2026-08-17",
    x: 14, y: 62,
  },
  {
    title: "Presque",
    message: "On sent que la date approche. Deux ans, ça se fête, et ça se prépare avec le cœur.",
    unlockDate: "2026-08-25",
    x: 65, y: 85,
  },
  {
    title: "Le compte à rebours commence",
    message: "Encore quelques semaines avant nos deux ans. J'ai hâte, sincèrement.",
    unlockDate: "2026-09-01",
    x: 36, y: 10,
  },
  {
    title: "Une semaine avant",
    message: "Une semaine avant le grand jour. Le temps s'accélère, ou peut-être c'est juste mon impatience.",
    unlockDate: "2026-09-10",
    x: 88, y: 38,
  },
  {
    title: "Les derniers jours",
    message: "Plus que deux jours avant nos deux ans. J'ai plein de choses à te dire ce jour-là.",
    unlockDate: "2026-09-15",
    x: 20, y: 20,
  },
  {
    title: "Deux ans ensemble",
    message: "Deux ans. Deux années entières à construire quelque chose de vrai avec toi. Merci d'avoir marché ce chemin à mes côtés.",
    unlockDate: "2026-09-17",
    x: 50, y: 50, size: 1.8,
  },
  {
    title: "Le lendemain de nos deux ans",
    message: "La fête est passée, mais ce que je ressens pour toi, lui, ne s'arrête pas.",
    unlockDate: "2026-09-20",
    x: 75, y: 60,
  },
  {
    title: "Vers de nouveaux souvenirs",
    message: "Deux ans de faits, une infinité d'autres à venir. J'ai hâte de continuer à les écrire avec toi.",
    unlockDate: "2026-09-25",
    x: 30, y: 90,
  },
  {
    title: "Le début d'une troisième année",
    message: "On entre dans une nouvelle année à deux. Je ne sais pas ce qu'elle nous réserve, mais je sais que je veux la vivre avec toi.",
    unlockDate: "2026-10-01",
    x: 55, y: 12,
  },
  {
    title: "Continuer, ensemble",
    message: "Peu importe les tempêtes qu'on a traversées ou celles qui viendront, je choisis de rester, encore et encore.",
    unlockDate: "2026-10-10",
    x: 95, y: 45,
  },
  {
    title: "À nous, et à ce qui vient",
    message: "Cette constellation continuera de grandir, une étoile à la fois, comme nous.",
    unlockDate: "2026-10-17",
    x: 45, y: 5, size: 1.5,
  },
];

// export default capsules;

async function main() {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.DATABASE_URL?.includes("localhost")
      ? false
      : { rejectUnauthorized: false },
  });

  for (const c of capsules) {
    await pool.query(
      `INSERT INTO capsules (title, message, media_url, unlock_date, position_x, position_y, size)
       VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [c.title, c.message, c.mediaUrl ?? null, c.unlockDate, c.x, c.y, c.size ?? 1.0]
    );
  }

  console.log(`✅ ${capsules.length} capsules insérées.`);
  await pool.end();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});