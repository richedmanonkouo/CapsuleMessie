export interface CapsuleStar {
  id: number;
  title: string;
  unlockDate: string; // ISO date
  positionX: number;
  positionY: number;
  size: number;
  unlocked: boolean;
  unlockOrder: number | null; // rang de déblocage, pour tracer la constellation
}

export interface CapsuleDetail extends CapsuleStar {
  message: string;
  mediaUrl: string | null;
}
