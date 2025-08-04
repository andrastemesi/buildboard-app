import { colors } from '../constants/theme';

/**
 * Gets the build tier badge based on build count
 * @param {number} buildCount - Number of builds
 * @returns {Object} Badge object with text, color, and type
 */
export const getBuildBadge = (buildCount) => {
  if (buildCount < 5) return { 
    text: 'NEW BUILDER', 
    color: colors.primary, 
    type: 'new-builder',
    key: 'new-builder'
  };
  if (buildCount <= 15) return { 
    text: 'KEEB ENTHUSIAST', 
    color: colors.success, 
    type: 'keeb-enthusiast',
    key: 'keeb-enthusiast'
  };
  return { 
    text: 'KEEB EXPERT', 
    color: colors.warning, 
    type: 'keeb-expert',
    key: 'keeb-expert'
  };
};

/**
 * Determines if a user qualifies for the "FIRST USER" badge
 * @param {string} createdAt - User's creation date (ISO string)
 * @returns {boolean}
 */
export const isFirstUser = (createdAt) => {
  if (!createdAt) return false;
  return new Date(createdAt) < new Date('2025-09-30');
};

/**
 * Calculates the join tier based on user's creation date
 * @param {string} createdAt - User's creation date (ISO string)
 * @returns {string|null} Join tier string or null
 */
export const calculateJoinTier = (createdAt) => {
  if (!createdAt) return null;
  
  const now = new Date();
  const joinDate = new Date(createdAt);
  const daysSinceJoin = Math.floor((now - joinDate) / (1000 * 60 * 60 * 24));
  
  if (daysSinceJoin >= 1000) return '1000+';
  if (daysSinceJoin >= 500) return '500+';
  if (daysSinceJoin >= 200) return '200+';
  if (daysSinceJoin >= 100) return '100+';
  if (daysSinceJoin >= 50) return '50+';
  if (daysSinceJoin >= 10) return '10+';
  if (daysSinceJoin >= 3) return '3+';
  return 'recently';
};

/**
 * Gets the join badge based on user's join tier
 * @param {string} joinTier - User's join tier
 * @returns {Object|null} Badge object with text and color, or null if no badge
 */
export const getJoinBadge = (joinTier) => {
  const tierMap = {
    'recently': { text: 'Joined Recently', color: colors.primaryLight },
    '3+': { text: '3+ Days', color: colors.surfaceTertiary },
    '10+': { text: '10+ Days', color: colors.surfaceTertiary },
    '50+': { text: '50+ Days', color: colors.surfaceTertiary },
    '100+': { text: '100+ Days', color: colors.surfaceTertiary },
    '200+': { text: '200+ Days', color: colors.surfaceTertiary },
    '500+': { text: '500+ Days', color: colors.surfaceTertiary },
    '1000+': { text: '1000+ Days', color: colors.warning },
  };
  return tierMap[joinTier] || null;
};

/**
 * Gets all user badges based on user data and build count
 * @param {Object} user - User object with createdAt, joinTier, etc.
 * @param {number} buildCount - Number of builds the user has
 * @returns {Array} Array of badge objects
 */
export const getUserBadges = (user, buildCount) => {
  const badges = [];

  // Build tier badge (always present if buildCount is provided)
  if (buildCount !== undefined && buildCount >= 0) {
    const buildBadge = getBuildBadge(buildCount);
    badges.push(buildBadge);
  }

  // First User badge - prioritize backend-provided boolean for privacy
  // If backend provides isFirstUser boolean, use that (protects user registration date)
  // Otherwise, fallback to calculating from createdAt for own profile
  let showFirstUserBadge = false;
  if (user?.isFirstUser !== undefined) {
    // Backend has calculated this for us (privacy-safe)
    showFirstUserBadge = user.isFirstUser;
  } else if (user?.createdAt) {
    // Fallback calculation for own profile where createdAt is available
    showFirstUserBadge = isFirstUser(user.createdAt);
  }
  
  if (showFirstUserBadge) {
    badges.push({
      key: 'first-user',
      text: 'FIRST USER',
      type: 'first-user'
    });
  }

  // Join badge - calculate from createdAt if joinTier is not provided
  const joinTier = user?.joinTier || calculateJoinTier(user?.createdAt);
  const joinBadgeData = getJoinBadge(joinTier);
  if (joinBadgeData) {
    badges.push({
      key: 'join-tier',
      text: joinBadgeData.text.toUpperCase(),
      type: 'join-tier',
      color: joinBadgeData.color
    });
  }

  return badges;
};
