import React, { useContext, useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BuildLogContext } from '../../context/BuildLogContext';
import { colors, typography, spacing, borderRadius, shadows } from '../../constants/theme';

export default function BuildLogListScreen({ navigation, route }) {
  const { buildLogs } = useContext(BuildLogContext);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    if (route?.params?.deleted) {
      setShowToast(true);
      // Remove the param so it doesn't show again on re-render
      navigation.setParams({ deleted: undefined });
      setTimeout(() => setShowToast(false), 2200);
    }
  }, [route?.params?.deleted]);

  const renderBuildItem = ({ item }) => (
    <TouchableOpacity
      style={styles.item}
      onPress={() => navigation.navigate('BuildLogDetail', { buildId: item.id })}
      activeOpacity={0.8}
    >
      <LinearGradient
        colors={[colors.surface, colors.surfaceSecondary]}
        style={styles.itemGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.itemHeader}>
          <View style={styles.titleContainer}>
            <Text style={styles.itemTitle}>{item.title}</Text>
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
            <Text style={styles.specValue}>{item.case}</Text>
          </View>
          <View style={styles.specRow}>
            <Text style={styles.specLabel}>Switches</Text>
            <Text style={styles.specValue}>{item.switches}</Text>
          </View>
          <View style={styles.specRow}>
            <Text style={styles.specLabel}>Keycaps</Text>
            <Text style={styles.specValue}>{item.keycaps}</Text>
          </View>
        </View>
        
        {item.notes && (
          <View style={styles.notesContainer}>
            <Text style={styles.itemNotes} numberOfLines={2}>
              {item.notes}
            </Text>
          </View>
        )}
        
        <View style={styles.itemFooter}>
          <View style={styles.photoCountContainer}>
            <Text style={styles.photoCount}>
              📸 {item.photos.length} photo{item.photos.length !== 1 ? 's' : ''}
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
            data={buildLogs}
            keyExtractor={item => item.id}
            renderItem={renderBuildItem}
            style={styles.list}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        </>
      )}
      {showToast && (
        <View style={styles.toastContainer} pointerEvents="none">
          <LinearGradient
            colors={[colors.primaryLight + 'CC', colors.surfaceSecondary + 'CC']}
            style={styles.toast}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Text style={styles.toastText}>Build deleted</Text>
          </LinearGradient>
        </View>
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
  toastContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 32,
    alignItems: 'center',
    zIndex: 100,
  },
  toast: {
    width: '90%',
    maxWidth: 400,
    borderRadius: borderRadius.xl,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 6,
  },
  toastText: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: '600',
    textAlign: 'center',
  },
}); 