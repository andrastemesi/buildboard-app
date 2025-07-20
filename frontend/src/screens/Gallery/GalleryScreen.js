import React, { useEffect } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, Dimensions, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useFocusEffect } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useBuildLogs } from '../../context/BuildLogContext';
import { colors, typography, spacing, borderRadius, shadows } from '../../constants/theme';

const numColumns = 2;
const screenWidth = Dimensions.get('window').width;
const imageSize = (screenWidth - 48) / numColumns; // 48 = padding + margins

export default function GalleryScreen({ navigation }) {
  const { galleryBuilds, loading, fetchGalleryBuilds } = useBuildLogs();

  useFocusEffect(
    React.useCallback(() => {
      fetchGalleryBuilds();
    }, [])
  );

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
            source={require('../../../assets/icon.png')} 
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
          <View style={styles.voteCountBadge}>
            <Text style={styles.voteCountText}>
              {item.voteCount || 0} ❤️
            </Text>
          </View>
          <View style={styles.photoCountBadge}>
            <Text style={styles.photoCountText}>
              {item.photos?.length || 0} 📸
            </Text>
          </View>
        </View>
        
        <View style={styles.buildInfo}>
          <Text style={styles.buildTitle} numberOfLines={1}>
            {item.name}
          </Text>
          <Text style={styles.buildSubtitle} numberOfLines={1}>
            {item.customCase || 'N/A'}
          </Text>
          <View style={styles.specsContainer}>
            <Text style={styles.buildSpecs} numberOfLines={1}>
              {item.customSwitches || 'N/A'} • {item.customKeycaps || 'N/A'}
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
        <Text style={styles.emptyTitle}>The Gallery is Empty</Text>
        <Text style={styles.emptySubtitle}>
          Be the first to share a build!
        </Text>
      </LinearGradient>
    </View>
  );

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={['top']}>
        <StatusBar style="light" />
        <LinearGradient
          colors={colors.gradientBackground}
          style={styles.container}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
        >
          <View style={styles.switchContactHeader}>
            <View style={styles.contactLine}>
              <View style={styles.switchContact} />
              <View style={styles.switchContact} />
              <View style={styles.switchContact} />
              <View style={styles.switchContact} />
              <View style={styles.switchContact} />
            </View>
          </View>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Keebs Gallery</Text>
            <Text style={styles.headerSubtitle}>Loading gallery...</Text>
          </View>
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <ActivityIndicator size="large" />
          </View>
        </LinearGradient>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={['top']}>
      <StatusBar style="light" />
      <LinearGradient
        colors={colors.gradientBackground}
        style={styles.container}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      >
        <View style={styles.switchContactHeader}>
          <View style={styles.contactLine}>
            <View style={styles.switchContact} />
            <View style={styles.switchContact} />
            <View style={styles.switchContact} />
            <View style={styles.switchContact} />
            <View style={styles.switchContact} />
          </View>
        </View>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Keebs Gallery</Text>
          <Text style={styles.headerSubtitle}>
            {galleryBuilds.length} build{galleryBuilds.length !== 1 ? 's' : ''} in the gallery
          </Text>
        </View>

        {galleryBuilds.length === 0 ? (
          <EmptyState />
        ) : (
          <FlatList
            data={galleryBuilds}
            keyExtractor={item => item.id.toString()}
            numColumns={numColumns}
            renderItem={renderBuildItem}
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
          />
        )}
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  switchContactHeader: {
    height: 24,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
    elevation: 1,
  },
  contactLine: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.lg,
    position: 'relative',
  },
  switchContact: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
    opacity: 0.7,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 2,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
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
  voteCountBadge: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
    backgroundColor: colors.surfaceTertiary,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  voteCountText: {
    ...typography.caption,
    color: colors.textSecondary,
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
