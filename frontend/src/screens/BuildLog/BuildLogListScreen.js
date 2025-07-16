import React, { useEffect, useRef } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useFocusEffect } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useBuildLogs } from '../../context/BuildLogContext';
import { colors, typography, spacing, borderRadius, shadows } from '../../constants/theme';

export default function BuildLogListScreen({ navigation }) {
  const { buildLogs, loading, fetchBuildLogs } = useBuildLogs();
  const flatListRef = useRef(null);

  useEffect(() => {
    fetchBuildLogs();
  }, []);

  const renderBuildItem = ({ item }) => (
    <TouchableOpacity
      style={styles.item}
      onPress={() => navigation.navigate('BuildLogDetail', { buildId: item.id })}
      activeOpacity={0.8}
      testID={`build-item-${item.id}`}
    >
      <LinearGradient
        colors={[colors.surface, colors.surfaceSecondary]}
        style={styles.itemGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.itemHeader}>
          <View style={styles.titleContainer}>
            <Text style={styles.itemTitle}>{item.name}</Text>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>Active</Text>
            </View>
          </View>
          <Text style={styles.itemDate}>
            {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : 'Recently added'}
          </Text>
        </View>
        
        <View style={styles.itemSpecs}>
          <View style={styles.specRow}>
            <Text style={styles.specLabel}>Case</Text>
            <Text style={styles.specValue}>{item.customCase || 'N/A'}</Text>
          </View>
          <View style={styles.specRow}>
            <Text style={styles.specLabel}>Switches</Text>
            <Text style={styles.specValue}>{item.customSwitches || 'N/A'}</Text>
          </View>
          <View style={styles.specRow}>
            <Text style={styles.specLabel}>Keycaps</Text>
            <Text style={styles.specValue}>{item.customKeycaps || 'N/A'}</Text>
          </View>
        </View>
        
        {item.description && (
          <View style={styles.notesContainer}>
            <Text style={styles.itemNotes} numberOfLines={2}>
              {item.description}
            </Text>
          </View>
        )}
        
        <View style={styles.itemFooter}>
          <View style={styles.photoCountContainer}>
            <Text style={styles.photoCount}>
              📸 {item.photos?.length || 0} {item.photos?.length === 1 ? 'photo' : 'photos'}
            </Text>
          </View>
          <View style={styles.viewButton}>
            <Text style={styles.viewButtonText}>View Details</Text>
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
          Start documenting your mechanical keyboard collection!
        </Text>
        <TouchableOpacity 
          style={styles.addFirstBuildButton}
          onPress={() => navigation.navigate('BuildLogEdit')}
          activeOpacity={0.8}
          testID="add-first-build-button"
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

  const LoadingScreen = () => (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={['top']}>
      <StatusBar style="light" backgroundColor={colors.background} />
      <LinearGradient
        colors={colors.gradientBackground}
        style={styles.container}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>My Keebs</Text>
          <Text style={styles.headerSubtitle}>Loading your builds...</Text>
        </View>
        
        <View style={styles.loadingContainer}>
          <LinearGradient
            colors={[colors.surface, colors.surfaceSecondary]}
            style={styles.loadingGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <ActivityIndicator size="large" color={colors.primary} />
            <Text style={styles.loadingText}>Loading your builds...</Text>
          </LinearGradient>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={['top']}>
      <StatusBar style="light" backgroundColor={colors.background} />
      <LinearGradient
        colors={colors.gradientBackground}
        style={styles.container}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>My Keebs</Text>
          <Text style={styles.headerSubtitle}>
            {buildLogs.length} build{buildLogs.length !== 1 ? 's' : ''} in your collection
          </Text>
        </View>

        {buildLogs.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            <View style={styles.addButtonContainer}>
              <TouchableOpacity 
                style={styles.addButton}
                onPress={() => navigation.navigate('BuildLogEdit')}
                activeOpacity={0.8}
                testID="add-new-build-button"
              >
                <LinearGradient
                  colors={colors.gradientPrimary}
                  style={styles.addButtonGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <Text style={styles.addButtonText}>+ Add New Build</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>

            <FlatList
              ref={flatListRef}
              data={buildLogs}
              keyExtractor={item => item.id.toString()}
              renderItem={renderBuildItem}
              style={styles.list}
              contentContainerStyle={styles.listContent}
              showsVerticalScrollIndicator={false}
            />
          </>
        )}
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: spacing.lg,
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
  addButtonContainer: {
    padding: spacing.md,
  },
  addButton: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  addButtonGradient: {
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  addButtonText: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  list: {
    flex: 1,
  },
  listContent: {
    padding: spacing.md,
  },
  item: {
    marginBottom: spacing.md,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  itemGradient: {
    padding: spacing.lg,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  titleContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  itemTitle: {
    ...typography.h4,
    color: colors.textPrimary,
    flex: 1,
  },
  statusBadge: {
    backgroundColor: colors.success,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  statusText: {
    ...typography.caption,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  itemDate: {
    ...typography.bodySmall,
    color: colors.textTertiary,
    marginLeft: spacing.sm,
  },
  itemSpecs: {
    marginBottom: spacing.md,
  },
  specRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  specLabel: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  specValue: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    flex: 1,
    textAlign: 'right',
    marginLeft: spacing.sm,
  },
  notesContainer: {
    backgroundColor: colors.surfaceTertiary,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    marginBottom: spacing.md,
  },
  itemNotes: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    fontStyle: 'italic',
    lineHeight: 20,
  },
  itemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  photoCountContainer: {
    backgroundColor: colors.surfaceTertiary,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  photoCount: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  viewButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
  },
  viewButtonText: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    fontWeight: '600',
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
  addFirstBuildText: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  loadingGradient: {
    padding: spacing.xl,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    width: '100%',
    maxWidth: 300,
  },
  loadingText: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.lg,
    textAlign: 'center',
  },
});
