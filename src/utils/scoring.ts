const BASE_POINTS = 100;
const MAX_TIME_BONUS = 50;
const TIME_LIMIT = 15;

export function calculateTimeBonus(timeRemaining: number): number {
  if (timeRemaining <= 0) return 0;
  const timeRatio = timeRemaining / TIME_LIMIT;
  return Math.round(MAX_TIME_BONUS * timeRatio);
}

export function getStreakMultiplier(streak: number): number {
  if (streak >= 5) return 2.0;
  if (streak >= 3) return 1.5;
  return 1.0;
}

export function calculatePoints(
  isCorrect: boolean,
  timeRemaining: number,
  streak: number,
  lifelineUsed: boolean
): number {
  if (!isCorrect) return 0;

  let baseWithTime = BASE_POINTS + calculateTimeBonus(timeRemaining);
  let withStreak = baseWithTime * getStreakMultiplier(streak);

  if (lifelineUsed) {
    return Math.round(withStreak * 0.5);
  }

  return Math.round(withStreak);
}

export function getNextStreak(isCorrect: boolean, currentStreak: number): number {
  if (isCorrect) {
    return currentStreak + 1;
  }
  return 0;
}