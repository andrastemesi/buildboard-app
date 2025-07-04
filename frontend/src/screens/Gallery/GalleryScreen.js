import React, { useContext } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BuildLogContext } from '../../context/BuildLogContext';
import { colors, typography, spacing, borderRadius, shadows } from '../../constants/theme';

const numColumns = 2;
const screenWidth = Dimensions.get('window').width;
const imageSize = (screenWidth - 48) / numColumns; // 48 = padding + margins

export default function GalleryScreen({ navigation }) {
  const { buildLogs } = useContext(BuildLogContext);

  const renderBuildItem = ({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() => navigation.navigate('BuildLogDetail', { buildId: item.id })}
      activeOpacity={0.8}
      testID={`gallery-build-item-${item.id}`}
    >
      <LinearGradient
        colors={[colors.surface, colors.surfaceSecondary]}
        style={styles.itemGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.imageContainer}>
          <Image 
            source={item.photos[0]} 
            style={styles.image}
            resizeMode="cover"
          />
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.7)']}
            style={styles.imageOverlay}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
          >
            <View style={styles.overlayContent}>
              <Text style={styles.overlayText}>View Details</Text>
            </View>
          </LinearGradient>
          <View style={styles.photoCountBadge}>
            <Text style={styles.photoCountText}>
              {item.photos.length} 📸
            </Text>
          </View>
        </View>
        
        <View style={styles.buildInfo}>
          <Text style={styles.buildTitle} numberOfLines={1}>
            {item.title}
          </Text>
          <Text style={styles.buildSubtitle} numberOfLines={1}>
            {item.case}
          </Text>
          <View style={styles.specsContainer}>
            <Text style={styles.buildSpecs} numberOfLines={1}>
              {item.switches} • {item.keycaps}
            </Text>
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );

  const EmptyState = () => (
    <View style={styles.emptyState}>
      <LinearGradient
        colors={[colors.surface, colors.surfaceSecondary]}
        style={styles.emptyGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={styles.emptyTitle}>No Builds Yet</Text>
        <Text style={styles.emptySubtitle}>
          Start documenting your mechanical keyboard builds!
        </Text>
        <TouchableOpacity 
          style={styles.addFirstBuildButton}
          onPress={() => navigation.navigate('BuildLogEdit')}
          activeOpacity={0.8}
          testID="gallery-add-first-build-button"
        >
          <LinearGradient
            colors={colors.gradientPrimary}
            style={styles.addButtonGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Text style={styles.addFirstBuildText}>Add Your First Build</Text>
          </LinearGradient>
          </TouchableOpacity>
      </LinearGradient>
    </View>
  );

  return (
    <LinearGradient
      colors={colors.gradientBackground}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Keebs Gallery</Text>
        <Text style={styles.headerSubtitle}>
          {buildLogs.length} build{buildLogs.length !== 1 ? 's' : ''} in your collection
        </Text>
      </View>

      {buildLogs.length === 0 ? (
        <EmptyState />
      ) : (
        <FlatList
          data={buildLogs}
          keyExtractor={item => item.id}
          numColumns={numColumns}
          renderItem={renderBuildItem}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      )}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: spacing.lg,
    paddingBottom: spacing.md,
  },
  headerTitle: {
    ...typography.h1,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  listContainer: {
    padding: spacing.md,
  },
  item: {
    flex: 1,
    margin: spacing.sm,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  itemGradient: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: imageSize,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'flex-end',
    padding: spacing.md,
  },
  overlayContent: {
    alignItems: 'center',
  },
  overlayText: {
    color: colors.textPrimary,
    ...typography.bodySmall,
    fontWeight: '600',
  },
  photoCountBadge: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    backgroundColor: colors.surfaceTertiary,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  photoCountText: {
    ...typography.caption,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  buildInfo: {
    padding: spacing.md,
  },
  buildTitle: {
    ...typography.h4,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  buildSubtitle: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  specsContainer: {
    backgroundColor: colors.surfaceTertiary,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.md,
  },
  buildSpecs: {
    ...typography.caption,
    color: colors.textTertiary,
    textAlign: 'center',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  emptyGradient: {
    padding: spacing.xl,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    width: '100%',
  },
  emptyTitle: {
    ...typography.h2,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  emptySubtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.xl,
    lineHeight: 24,
  },
  addFirstBuildButton: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  addButtonGradient: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  addFirstBuildText: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: '600',
  },
}); 