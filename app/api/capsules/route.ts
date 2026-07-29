import { NextResponse } from "next/server";
import { getPool } from "@/lib/db";
import type { CapsuleStar } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET() {
  const pool = getPool();

  const { rows } = await pool.query<{
    id: number;
    title: string;
    unlock_date: string;
    position_x: string;
    position_y: string;
    size: string;
  }>(
    `SELECT id, title, unlock_date, position_x, position_y, size
     FROM capsules
     ORDER BY unlock_date ASC`
  );

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let unlockOrderCounter = 0;

  const stars: CapsuleStar[] = rows.map((r) => {
    const unlockDate = new Date(r.unlock_date);
    const unlocked = unlockDate <= today;
    const unlockOrder = unlocked ? ++unlockOrderCounter : null;

    return {
      id: r.id,
      title: r.title,
      unlockDate: r.unlock_date,
      positionX: parseFloat(r.position_x),
      positionY: parseFloat(r.position_y),
      size: parseFloat(r.size),
      unlocked,
      unlockOrder,
    };
  });

  return NextResponse.json({ stars });
}
