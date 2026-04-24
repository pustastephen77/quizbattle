import { 
  calculatePoints, 
  calculateTimeBonus, 
  getStreakMultiplier, 
  getNextStreak 
} from '../src/utils/scoring';

describe('Scoring System', () => {
  describe('calculateTimeBonus', () => {
    it('should return 0 when time remaining is 0', () => {
      expect(calculateTimeBonus(0)).toBe(0);
    });

    it('should return max bonus when answering instantly', () => {
      const bonus = calculateTimeBonus(15);
      expect(bonus).toBe(50);
    });

    it('should return approximately half bonus at half time', () => {
      const bonus = calculateTimeBonus(7.5);
      expect(bonus).toBeCloseTo(25, 0);
    });

    it('should return 0 for negative time', () => {
      expect(calculateTimeBonus(-1)).toBe(0);
    });
  });

  describe('getStreakMultiplier', () => {
    it('should return 1.0 for streak below 3', () => {
      expect(getStreakMultiplier(0)).toBe(1.0);
      expect(getStreakMultiplier(1)).toBe(1.0);
      expect(getStreakMultiplier(2)).toBe(1.0);
    });

    it('should return 1.5 for streak of 3 or 4', () => {
      expect(getStreakMultiplier(3)).toBe(1.5);
      expect(getStreakMultiplier(4)).toBe(1.5);
    });

    it('should return 2.0 for streak of 5 or higher', () => {
      expect(getStreakMultiplier(5)).toBe(2.0);
      expect(getStreakMultiplier(10)).toBe(2.0);
    });
  });

  describe('calculatePoints', () => {
    it('should return 0 for wrong answer', () => {
      const points = calculatePoints(false, 10, 3, false);
      expect(points).toBe(0);
    });

    it('should return base points for correct answer with no time', () => {
      const points = calculatePoints(true, 0, 0, false);
      expect(points).toBe(100);
    });

    it('should include time bonus for fast answers', () => {
      const pointsWithTime = calculatePoints(true, 15, 0, false);
      const pointsNoTime = calculatePoints(true, 0, 0, false);
      expect(pointsWithTime).toBeGreaterThan(pointsNoTime);
    });

    it('should apply streak multiplier at 3 streak', () => {
      const pointsNoStreak = calculatePoints(true, 10, 2, false);
      const pointsWithStreak = calculatePoints(true, 10, 3, false);
      expect(pointsWithStreak).toBeGreaterThan(pointsNoStreak);
    });

    it('should apply streak multiplier at 5 streak', () => {
      const points3Streak = calculatePoints(true, 10, 3, false);
      const points5Streak = calculatePoints(true, 10, 5, false);
      expect(points5Streak).toBeGreaterThan(points3Streak);
    });

    it('should halve points when lifeline is used', () => {
      const pointsWithoutLifeline = calculatePoints(true, 10, 0, false);
      const pointsWithLifeline = calculatePoints(true, 10, 0, true);
      expect(pointsWithLifeline).toBe(Math.round(pointsWithoutLifeline * 0.5));
    });

    it('should apply both lifeline and streak correctly', () => {
      const points = calculatePoints(true, 10, 5, true);
      expect(points).toBeGreaterThan(0);
    });
  });

  describe('getNextStreak', () => {
    it('should increment streak on correct answer', () => {
      expect(getNextStreak(true, 0)).toBe(1);
      expect(getNextStreak(true, 3)).toBe(4);
    });

    it('should reset streak on wrong answer', () => {
      expect(getNextStreak(false, 5)).toBe(0);
      expect(getNextStreak(false, 0)).toBe(0);
    });
  });
});