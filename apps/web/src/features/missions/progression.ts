'Progression_formula: XP_required = 100 * (level ^ 2)'

export interface XPProgression {
  totalXP: number;
  level: number;
  xpIntoLevel: number;
  xpRequiredForNextLevel: number;
  xpToNextLevel: number;
  progressPercent: number;
}

export function getXPForNextLevel(level: number): number {
  return 100 * Math.pow(level, 2);
}

export function calculateXPProgress(
  totalXP: number
): XPProgression {
  let remainingXP = Math.max(0, Math.floor(totalXP));
  let level = 1;

  let requiredXP = getXPForNextLevel(level);

  while (remainingXP >= requiredXP) {
    remainingXP -= requiredXP;
    level += 1;
    requiredXP = getXPForNextLevel(level);
  }

  return {
    totalXP: Math.max(0, Math.floor(totalXP)),
    level,
    xpIntoLevel: remainingXP,
    xpRequiredForNextLevel: requiredXP,
    xpToNextLevel: requiredXP - remainingXP,
    progressPercent: (remainingXP / requiredXP) * 100,
  };
}