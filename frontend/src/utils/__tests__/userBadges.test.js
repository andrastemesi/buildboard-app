import { getUserBadges, isFirstUser, getJoinBadge, getBuildBadge, calculateJoinTier } from '../userBadges';

describe('userBadges utility', () => {
  describe('getBuildBadge', () => {
    it('returns New Builder badge for users with less than 5 builds', () => {
      expect(getBuildBadge(0)).toEqual({
        text: 'NEW BUILDER',
        color: expect.any(String),
        type: 'new-builder',
        key: 'new-builder'
      });
      
      expect(getBuildBadge(4)).toEqual({
        text: 'NEW BUILDER',
        color: expect.any(String),
        type: 'new-builder',
        key: 'new-builder'
      });
    });

    it('returns Keeb Enthusiast badge for users with 5-15 builds', () => {
      expect(getBuildBadge(5)).toEqual({
        text: 'KEEB ENTHUSIAST',
        color: expect.any(String),
        type: 'keeb-enthusiast',
        key: 'keeb-enthusiast'
      });
      
      expect(getBuildBadge(10)).toEqual({
        text: 'KEEB ENTHUSIAST',
        color: expect.any(String),
        type: 'keeb-enthusiast',
        key: 'keeb-enthusiast'
      });
      
      expect(getBuildBadge(15)).toEqual({
        text: 'KEEB ENTHUSIAST',
        color: expect.any(String),
        type: 'keeb-enthusiast',
        key: 'keeb-enthusiast'
      });
    });

    it('returns Keeb Expert badge for users with more than 15 builds', () => {
      expect(getBuildBadge(16)).toEqual({
        text: 'KEEB EXPERT',
        color: expect.any(String),
        type: 'keeb-expert',
        key: 'keeb-expert'
      });
      
      expect(getBuildBadge(100)).toEqual({
        text: 'KEEB EXPERT',
        color: expect.any(String),
        type: 'keeb-expert',
        key: 'keeb-expert'
      });
    });
  });

  describe('isFirstUser', () => {
    it('returns true for users created before 2025-09-30', () => {
      expect(isFirstUser('2025-01-01T00:00:00.000Z')).toBe(true);
      expect(isFirstUser('2025-09-29T23:59:59.999Z')).toBe(true);
    });

    it('returns false for users created on or after 2025-09-30', () => {
      expect(isFirstUser('2025-09-30T00:00:00.000Z')).toBe(false);
      expect(isFirstUser('2025-10-01T00:00:00.000Z')).toBe(false);
      expect(isFirstUser('2026-01-01T00:00:00.000Z')).toBe(false);
    });

    it('returns false for null or undefined createdAt', () => {
      expect(isFirstUser(null)).toBe(false);
      expect(isFirstUser(undefined)).toBe(false);
    });
  });

  describe('calculateJoinTier', () => {
    it('returns correct tier for different join periods', () => {
      const now = new Date();
      
      // Test recently joined (2 days ago)
      const recentDate = new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000);
      expect(calculateJoinTier(recentDate.toISOString())).toBe('recently');
      
      // Test 5 days ago
      const fiveDaysAgo = new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000);
      expect(calculateJoinTier(fiveDaysAgo.toISOString())).toBe('3+');
      
      // Test 10 days ago
      const tenDaysAgo = new Date(now.getTime() - 15 * 24 * 60 * 60 * 1000);
      expect(calculateJoinTier(tenDaysAgo.toISOString())).toBe('10+');

      // Test 50 days ago
      const fiftyDaysAgo = new Date(now.getTime() - 50 * 24 * 60 * 60 * 1000);
      expect(calculateJoinTier(fiftyDaysAgo.toISOString())).toBe('50+');
      
      // Test 100+ days ago
      const hundredDaysAgo = new Date(now.getTime() - 150 * 24 * 60 * 60 * 1000);
      expect(calculateJoinTier(hundredDaysAgo.toISOString())).toBe('100+');
      
      // Test 200+ days ago
      const twoHundredDaysAgo = new Date(now.getTime() - 250 * 24 * 60 * 60 * 1000);
      expect(calculateJoinTier(twoHundredDaysAgo.toISOString())).toBe('200+');
      
      // Test 500+ days ago
      const fiveHundredDaysAgo = new Date(now.getTime() - 600 * 24 * 60 * 60 * 1000);
      expect(calculateJoinTier(fiveHundredDaysAgo.toISOString())).toBe('500+');
      
      // Test 1000+ days ago
      const thousandDaysAgo = new Date(now.getTime() - 1001 * 24 * 60 * 60 * 1000);
      expect(calculateJoinTier(thousandDaysAgo.toISOString())).toBe('1000+');
    });

    it('returns null for invalid dates', () => {
      expect(calculateJoinTier(null)).toBe(null);
      expect(calculateJoinTier(undefined)).toBe(null);
      expect(calculateJoinTier('')).toBe(null);
    });
  });

  describe('getJoinBadge', () => {
    it('returns correct badge for valid join tiers', () => {
      expect(getJoinBadge('recently')).toEqual({
        text: 'Joined Recently',
        color: expect.any(String)
      });
      
      expect(getJoinBadge('3+')).toEqual({
        text: '3+ Days',
        color: expect.any(String)
      });
      
      expect(getJoinBadge('10+')).toEqual({
        text: '10+ Days',
        color: expect.any(String)
      });
      
      expect(getJoinBadge('50+')).toEqual({
        text: '50+ Days',
        color: expect.any(String)
      });
      
      expect(getJoinBadge('100+')).toEqual({
        text: '100+ Days',
        color: expect.any(String)
      });
      
      expect(getJoinBadge('200+')).toEqual({
        text: '200+ Days',
        color: expect.any(String)
      });
      
      expect(getJoinBadge('500+')).toEqual({
        text: '500+ Days',
        color: expect.any(String)
      });
      
      expect(getJoinBadge('1000+')).toEqual({
        text: '1000+ Days',
        color: expect.any(String)
      });
    });

    it('returns null for invalid join tiers', () => {
      expect(getJoinBadge('invalid')).toBe(null);
      expect(getJoinBadge(null)).toBe(null);
      expect(getJoinBadge(undefined)).toBe(null);
    });
  });

  describe('getBuildBadge', () => {
    it('returns correct badge for different build counts', () => {
      expect(getBuildBadge(0)).toEqual({
        text: 'NEW BUILDER',
        color: expect.any(String),
        type: 'new-builder',
        key: 'new-builder'
      });
      
      expect(getBuildBadge(4)).toEqual({
        text: 'NEW BUILDER',
        color: expect.any(String),
        type: 'new-builder',
        key: 'new-builder'
      });
      
      expect(getBuildBadge(10)).toEqual({
        text: 'KEEB ENTHUSIAST',
        color: expect.any(String),
        type: 'keeb-enthusiast',
        key: 'keeb-enthusiast'
      });
      
      expect(getBuildBadge(20)).toEqual({
        text: 'KEEB EXPERT',
        color: expect.any(String),
        type: 'keeb-expert',
        key: 'keeb-expert'
      });
    });
  });

  describe('getUserBadges', () => {
    const mockUser = {
      createdAt: '2025-01-01T00:00:00.000Z',
      joinTier: '50+'
    };

    it('returns all applicable badges for a qualified user', () => {
      const badges = getUserBadges(mockUser, 10);
      
      expect(badges).toHaveLength(3);
      expect(badges.find(b => b.type === 'keeb-enthusiast')).toBeTruthy();
      expect(badges.find(b => b.type === 'first-user')).toBeTruthy();
      expect(badges.find(b => b.type === 'join-tier')).toBeTruthy();
    });

    it('returns build badge for new builder', () => {
      const badges = getUserBadges(mockUser, 2);
      
      expect(badges).toHaveLength(3);
      expect(badges.find(b => b.type === 'new-builder')).toBeTruthy();
      expect(badges.find(b => b.type === 'first-user')).toBeTruthy();
      expect(badges.find(b => b.type === 'join-tier')).toBeTruthy();
    });

    it('returns build badge for keeb expert', () => {
      const badges = getUserBadges(mockUser, 20);
      
      expect(badges).toHaveLength(3);
      expect(badges.find(b => b.type === 'keeb-expert')).toBeTruthy();
      expect(badges.find(b => b.type === 'first-user')).toBeTruthy();
      expect(badges.find(b => b.type === 'join-tier')).toBeTruthy();
    });

    it('returns only applicable badges for a user without first user status', () => {
      const newUser = {
        ...mockUser,
        createdAt: '2025-10-01T00:00:00.000Z'
      };
      
      const badges = getUserBadges(newUser, 10);
      
      expect(badges).toHaveLength(2);
      expect(badges.find(b => b.type === 'keeb-enthusiast')).toBeTruthy();
      expect(badges.find(b => b.type === 'first-user')).toBeFalsy();
      expect(badges.find(b => b.type === 'join-tier')).toBeTruthy();
    });

    it('returns only build badge for a user without other qualifications', () => {
      const newUser = {
        createdAt: '2025-10-01T00:00:00.000Z',
        joinTier: 'invalid'
      };
      
      const badges = getUserBadges(newUser, 5);
      
      expect(badges).toHaveLength(1);
      expect(badges.find(b => b.type === 'keeb-enthusiast')).toBeTruthy();
    });

    it('handles null/undefined user gracefully', () => {
      const badges = getUserBadges(null, 10);
      
      expect(badges).toHaveLength(1);
      expect(badges.find(b => b.type === 'keeb-enthusiast')).toBeTruthy();
    });

    it('returns correct badge structure', () => {
      const badges = getUserBadges(mockUser, 10);
      const enthusiastBadge = badges.find(b => b.type === 'keeb-enthusiast');
      
      expect(enthusiastBadge).toEqual({
        key: 'keeb-enthusiast',
        text: 'KEEB ENTHUSIAST',
        type: 'keeb-enthusiast',
        color: expect.any(String)
      });
    });

    it('uses backend-provided isFirstUser when available', () => {
      const userWithBackendFlag = {
        isFirstUser: false, // Backend says no
        joinTier: '50+'
      };
      
      const badges = getUserBadges(userWithBackendFlag, 10);
      
      expect(badges).toHaveLength(2); // Build badge + join badge (no first user)
      expect(badges.find(b => b.type === 'keeb-enthusiast')).toBeTruthy();
      expect(badges.find(b => b.type === 'first-user')).toBeFalsy();
      expect(badges.find(b => b.type === 'join-tier')).toBeTruthy();
    });

    it('falls back to createdAt calculation when isFirstUser is not provided by backend', () => {
      const userWithoutBackendFlag = {
        createdAt: '2025-01-01T00:00:00.000Z', // Should qualify for first user
        joinTier: '50+'
        // No isFirstUser field from backend
      };
      
      const badges = getUserBadges(userWithoutBackendFlag, 10);
      
      expect(badges).toHaveLength(3); // Build badge + first user + join badge
      expect(badges.find(b => b.type === 'keeb-enthusiast')).toBeTruthy();
      expect(badges.find(b => b.type === 'first-user')).toBeTruthy();
      expect(badges.find(b => b.type === 'join-tier')).toBeTruthy();
    });

    it('handles edge cases for buildCount', () => {
      const userWithData = {
        createdAt: '2025-01-01T00:00:00.000Z',
        joinTier: '50+'
      };
      
      // Test with undefined buildCount
      const badgesUndefined = getUserBadges(userWithData, undefined);
      expect(badgesUndefined).toHaveLength(2); // Only first user + join badge
      expect(badgesUndefined.find(b => b.type === 'new-builder')).toBeFalsy();
      
      // Test with negative buildCount (should not add build badge)
      const badgesNegative = getUserBadges(userWithData, -1);
      expect(badgesNegative).toHaveLength(2); // Only first user + join badge
      expect(badgesNegative.find(b => b.type === 'new-builder')).toBeFalsy();
      
      // Test with 0 buildCount (should add build badge)
      const badgesZero = getUserBadges(userWithData, 0);
      expect(badgesZero).toHaveLength(3); // Build badge + first user + join badge
      expect(badgesZero.find(b => b.type === 'new-builder')).toBeTruthy();
    });

    it('uses calculated joinTier when not provided', () => {
      const now = new Date();
      const recentDate = new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000);
      
      const userWithoutJoinTier = {
        createdAt: recentDate.toISOString(),
        isFirstUser: true
        // No joinTier provided
      };
      
      const badges = getUserBadges(userWithoutJoinTier, 10);
      
      expect(badges).toHaveLength(3);
      expect(badges.find(b => b.type === 'keeb-enthusiast')).toBeTruthy();
      expect(badges.find(b => b.type === 'first-user')).toBeTruthy();
      expect(badges.find(b => b.type === 'join-tier')).toBeTruthy();
      expect(badges.find(b => b.type === 'join-tier').text).toBe('JOINED RECENTLY');
    });
  });
});
