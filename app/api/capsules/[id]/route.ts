import { NextRequest, NextResponse } from "next/server";
import { getPool } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: idParam } = await params;
  const id = parseInt(idParam, 10);
  if (Number.isNaN(id)) {
    return NextResponse.json({ error: "id invalide" }, { status: 400 });
  }

  const pool = getPool();
  const { rows } = await pool.query(
    `SELECT id, title, message, media_url, unlock_date, position_x, position_y, size
     FROM capsules WHERE id = $1`,
    [id]
  );

  if (rows.length === 0) {
    return NextResponse.json({ error: "introuvable" }, { status: 404 });
  }

  const r = rows[0];
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const unlockDate = new Date(r.unlock_date);

  // Le serveur revérifie systématiquement la date : impossible de tricher
  // en appelant directement l'API avec l'id d'une capsule encore verrouillée.
  if (unlockDate > today) {
    return NextResponse.json(
      { error: "Cette capsule n'est pas encore débloquée." },
      { status: 403 }
    );
  }

  return NextResponse.json({
    id: r.id,
    title: r.title,
    message: r.message,
    mediaUrl: r.media_url,
    unlockDate: r.unlock_date,
    positionX: parseFloat(r.position_x),
    positionY: parseFloat(r.position_y),
    size: parseFloat(r.size),
    unlocked: true,
    unlockOrder: null,
  });
}
