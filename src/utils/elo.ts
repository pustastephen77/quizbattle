export function calculateExpectedScore(playerElo: number, opponentElo: number): number {
  return 1 / (1 + Math.pow(10, (opponentElo - playerElo) / 400));
}

export function calculateKFactor(elo: number): number {
  return elo < 1200 ? 32 : 16;
}

export function calculateEloChange(
  playerElo: number,
  opponentElo: number,
  actualScore: number
): number {
  const expectedScore = calculateExpectedScore(playerElo, opponentElo);
  const kFactor = calculateKFactor(playerElo);
  return Math.round(kFactor * (actualScore - expectedScore));
}

export function getRankTitle(elo: number): string {
  if (elo < 800) return 'Beginner';
  if (elo < 1000) return 'Amateur';
  if (elo < 1200) return 'Intermediate';
  if (elo < 1400) return 'Advanced';
  if (elo < 1600) return 'Expert';
  if (elo < 1800) return 'Master';
  return 'Grandmaster';
}

export function getRankColor(elo: number): string {
  if (elo < 1000) return '#A0A0B0';
  if (elo < 1200) return '#00CEC9';
  if (elo < 1400) return '#6C5CE7';
  if (elo < 1600) return '#FFD700';
  return '#FF6B6B';
}