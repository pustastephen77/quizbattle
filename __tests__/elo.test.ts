import { calculateEloChange, calculateExpectedScore, calculateKFactor, getRankTitle, getRankColor } from '../src/utils/elo';

describe('ELO Calculation', () => {
  describe('calculateExpectedScore', () => {
    it('should return 0.5 when both players have the same ELO', () => {
      const expected = calculateExpectedScore(1000, 1000);
      expect(expected).toBe(0.5);
    });

    it('should return a value less than 0.5 when player has higher ELO', () => {
      const expected = calculateExpectedScore(1200, 1000);
      expect(expected).toBeLessThan(0.5);
      expect(expected).toBeGreaterThan(0);
    });

    it('should return a value greater than 0.5 when player has lower ELO', () => {
      const expected = calculateExpectedScore(800, 1000);
      expect(expected).toBeGreaterThan(0.5);
      expect(expected).toBeLessThan(1);
    });
  });

  describe('calculateKFactor', () => {
    it('should return 32 for players with ELO below 1200', () => {
      expect(calculateKFactor(800)).toBe(32);
      expect(calculateKFactor(1199)).toBe(32);
    });

    it('should return 16 for players with ELO 1200 or above', () => {
      expect(calculateKFactor(1200)).toBe(16);
      expect(calculateKFactor(1500)).toBe(16);
    });
  });

  describe('calculateEloChange', () => {
    it('should return positive ELO change when player wins', () => {
      const change = calculateEloChange(1000, 1000, 1);
      expect(change).toBePositive();
      expect(change).toBeGreaterThan(0);
    });

    it('should return negative ELO change when player loses', () => {
      const change = calculateEloChange(1000, 1000, 0);
      expect(change).toBeNegative();
      expect(change).toBeLessThan(0);
    });

    it('should return approximately zero when player draws with equal ELO', () => {
      const change = calculateEloChange(1000, 1000, 0.5);
      expect(change).toBeCloseTo(0, 0);
    });

    it('should return larger positive change when beating higher rated opponent', () => {
      const winVsLower = calculateEloChange(1000, 800, 1);
      const winVsHigher = calculateEloChange(1000, 1200, 1);
      expect(winVsHigher).toBeGreaterThan(winVsLower);
    });

    it('should return smaller negative change when losing to higher rated opponent', () => {
      const lossVsLower = calculateEloChange(1000, 800, 0);
      const lossVsHigher = calculateEloChange(1000, 1200, 0);
      expect(Math.abs(lossVsHigher)).toBeGreaterThan(Math.abs(lossVsLower));
    });
  });

  describe('getRankTitle', () => {
    it('should return Beginner for ELO below 800', () => {
      expect(getRankTitle(700)).toBe('Beginner');
    });

    it('should return Amateur for ELO between 800 and 999', () => {
      expect(getRankTitle(800)).toBe('Amateur');
      expect(getRankTitle(999)).toBe('Amateur');
    });

    it('should return Grandmaster for ELO 1800 or above', () => {
      expect(getRankTitle(1800)).toBe('Grandmaster');
    });
  });

  describe('getRankColor', () => {
    it('should return gray for low ELO', () => {
      expect(getRankColor(500)).toBe('#A0A0B0');
    });

    it('should return gold for high ELO', () => {
      expect(getRankColor(1500)).toBe('#FFD700');
    });
  });
});