import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography, spacing, borderRadius } from '../../constants/theme';

const RatingModal = ({ visible, onClose, vendor, onSubmitRating, existingRating = 0 }) => {
  const [selectedRating, setSelectedRating] = useState(0);
  const [animatedValue] = useState(new Animated.Value(0));
  const [submitting, setSubmitting] = useState(false);

  React.useEffect(() => {
    if (visible) {
      setSelectedRating(existingRating);
      Animated.spring(animatedValue, {
        toValue: 1,
        useNativeDriver: true,
        tension: 100,
        friction: 8,
      }).start();
    } else {
      Animated.spring(animatedValue, {
        toValue: 0,
        useNativeDriver: true,
        tension: 100,
        friction: 8,
      }).start();
    }
  }, [visible, existingRating]);

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      // Allow submission of 0 to remove rating, or positive rating to set/update
      await onSubmitRating(selectedRating);
      setSelectedRating(0);
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    setSelectedRating(0);
    onClose();
  };

  const handleStarPress = (starNumber) => {
    // If clicking the same star as currently selected, deselect it
    if (selectedRating === starNumber) {
      setSelectedRating(0);
    } else {
      setSelectedRating(starNumber);
    }
  };

  // Determine if submit button should be enabled
  const isSubmitEnabled = () => {
    if (submitting) return false;
    if (existingRating === 0) {
      // No existing rating: enable only if a rating is selected
      return selectedRating > 0;
    } else {
      // Has existing rating: enable if different from existing (including deselection to 0)
      return selectedRating !== existingRating;
    }
  };

  const renderStar = (starNumber) => {
    const isSelected = starNumber <= selectedRating;
    
    return (
      <TouchableOpacity
        key={starNumber}
        style={styles.starButton}
        onPress={() => handleStarPress(starNumber)}
        activeOpacity={0.8}
      >
        <View style={[styles.starKeycap, isSelected && styles.starKeycapSelected]}>
          <Ionicons 
            name={isSelected ? 'star' : 'star-outline'} 
            size={28} 
            color={isSelected ? colors.warning : colors.textTertiary} 
          />
        </View>
      </TouchableOpacity>
    );
  };

  const getRatingDescription = (rating) => {
    const descriptions = {
      1: 'Poor - Not recommended',
      2: 'Below Average - Has issues',
      3: 'Average - Decent choice',
      4: 'Good - Recommended',
      5: 'Excellent - Highly recommended',
    };
    return descriptions[rating] || 'Select a rating';
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
    >
      <View style={styles.overlay}>
        <TouchableOpacity 
          style={styles.overlayTouchable} 
          activeOpacity={1} 
          onPress={handleClose}
        />
        
        <Animated.View 
          style={[
            styles.modalContainer,
            {
              transform: [
                {
                  scale: animatedValue.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.8, 1],
                  }),
                },
                {
                  translateY: animatedValue.interpolate({
                    inputRange: [0, 1],
                    outputRange: [50, 0],
                  }),
                },
              ],
              opacity: animatedValue,
            },
          ]}
        >
          <LinearGradient
            colors={[colors.surface, colors.surfaceSecondary]}
            style={styles.modalGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            
            {/* Rating Stars */}
            <View style={styles.ratingSection}>
              <View style={styles.starsRow}>
                {[1, 2, 3, 4, 5].map(renderStar)}
              </View>
            </View>
            
            {/* Submit Button */}
            <TouchableOpacity
              style={[styles.submitButton, !isSubmitEnabled() && styles.submitButtonDisabled]}
              onPress={handleSubmit}
              activeOpacity={!isSubmitEnabled() ? 1 : 0.8}
              disabled={!isSubmitEnabled()}
            >
              <LinearGradient
                colors={
                  !isSubmitEnabled()
                    ? colors.gradientDisabled
                    : colors.gradientPrimary
                }
                style={styles.submitButtonGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                {submitting ? (
                  <ActivityIndicator size="small" color={colors.textPrimary} />
                ) : (
                  <Text 
                    style={[
                      styles.submitButtonText,
                      !isSubmitEnabled() && styles.submitButtonTextDisabled
                    ]}
                  >
                    Submit
                  </Text>
                )}
              </LinearGradient>
            </TouchableOpacity>
          </LinearGradient>
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  overlayTouchable: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  modalContainer: {
    width: '90%',
    maxWidth: 320,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  modalGradient: {
    padding: spacing.lg,
  },
  closeButton: {
    padding: spacing.xs,
  },
  ratingSection: {
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  starsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    justifyContent: 'center',
    width: '100%',
  },
  starButton: {
    alignItems: 'center',
  },
  starKeycap: {
    width: 44,
    height: 44,
    backgroundColor: colors.surfaceTertiary,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    borderBottomWidth: 3,
    borderBottomColor: colors.border,
    borderRightWidth: 2,
    borderRightColor: colors.border + '80',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
  },
  starKeycapSelected: {
    borderBottomColor: colors.warning,
    backgroundColor: colors.warning + '20',
    transform: [{ scale: 1.05 }],
    shadowColor: colors.warning,
    shadowOpacity: 0.4,
  },
  submitButton: {
    width: '100%',
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  submitButtonDisabled: {
    opacity: 0.7,
  },
  submitButtonGradient: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitButtonText: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  submitButtonTextDisabled: {
    color: colors.textPrimary,
  },
});

export default RatingModal;