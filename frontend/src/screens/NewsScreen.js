import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, TextInput, StyleSheet, Linking, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { colors, typography, spacing, borderRadius } from '../constants/theme';
import { fetchNews, fetchNewsScores } from '../api/news';

const NewsScreen = () => {
  const [newsItems, setNewsItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lastFullFetch, setLastFullFetch] = useState(0);



  // Load news items on mount
  useEffect(() => {
    loadNews();
  }, []);

  // Smart refresh logic on focus - only refetch if more than 1 hour old
  useFocusEffect(
    useCallback(() => {
      const timeSinceLastFetch = Date.now() - lastFullFetch;
      const STALE_TIME = 60 * 60 * 1000; // 1 hour
    
      if (timeSinceLastFetch > STALE_TIME) {
        // Full refetch if data is older than 1 hour
        loadNews();
      }
    }, [lastFullFetch])
  );

  const loadNews = async () => {
    try {
      setLoading(true);
      const data = await fetchNews();
      setNewsItems(data.news || []);
      setLastFullFetch(Date.now());
    } catch (error) {
      setNewsItems([]);
    } finally {
      setLoading(false);
    }
  };



  const handleLinkPress = (link) => {
    const url = link.startsWith('http') ? link : `https://${link}`;
    Linking.openURL(url).catch(err => {
      // Silent fail - link opening errors are not critical
    });
  };

  const formatDate = (dateString, isGroupBuy = false) => {
    if (!dateString) return 'TBD';
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return 'TBD';
    
    if (isGroupBuy) {
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric' 
      });
    }
    
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };


  const renderNewsItem = ({ item }) => {
    const formattedCreatedDate = formatDate(item.createdDate);
    const formattedGroupBuyDate = formatDate(item.groupBuyStartDate, true);
    
    return (
      <View style={styles.newsCard}>
        <LinearGradient
          colors={[colors.surface, colors.surfaceSecondary]}
          style={styles.newsCardGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          {/* Header with title and product type */}
          <View style={styles.newsHeader}>
            <View style={styles.titleRow}>
              <View style={styles.titleWithIcon}>
                <View style={styles.titleAccent} />
                <Text style={styles.newsTitle} numberOfLines={2}>
                  {item.title}
                </Text>
                <TouchableOpacity 
                  onPress={() => handleLinkPress(item.link)} 
                  activeOpacity={0.7}
                  style={styles.linkIcon}
                  testID={`link-icon-${item.title.replace(/\s+/g, '-').toLowerCase()}`}
                >
                  <Ionicons name="link-outline" size={18} color={colors.primary} />
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.metaRow}>
              <View style={styles.productTypeContainer}>
                <Text style={styles.productTypeText}>
                  {item.productType}
                </Text>
              </View>
              <View style={styles.dateContainer}>
                <Ionicons name="calendar-outline" size={14} color={colors.textTertiary} />
                <Text style={styles.dateText}>
                  {formattedCreatedDate}
                </Text>
              </View>
            </View>
          </View>
          
          {/* Description */}
          <Text style={styles.newsDescription} numberOfLines={3}>
            {item.description}
          </Text>
          
          {/* Details */}
          {item.details && item.details.length > 0 && (
            <>
              <View style={styles.subtleSeparator} />
              <View style={styles.detailsContainer}>
                {item.details.map((detail, index) => (
                  <View key={index} style={styles.detailItem}>
                    <Text style={styles.detailKey}>{detail.key}: </Text>
                    <Text style={styles.detailValue}>{detail.value}</Text>
                  </View>
                ))}
              </View>
              <View style={styles.subtleSeparator} />
            </>
          )}
          
          {/* Bottom Row - Price and Group Buy Date */}
          <View style={styles.bottomRow}>
            <View style={styles.priceContainer}>
              <Text style={styles.priceLabel}>Price:</Text>
              <Text style={styles.priceValue}>{item.price}</Text>
            </View>
            
            {formattedGroupBuyDate && (
              <View style={styles.groupBuyContainer}>
                <Text style={styles.groupBuyLabel}>Group Buy:</Text>
                <Text style={styles.groupBuyValue}>{formattedGroupBuyDate}</Text>
              </View>
            )}
          </View>
        </LinearGradient>
      </View>
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={['top']}>
        <StatusBar style="light" />
        <LinearGradient
          colors={colors.gradientBackground}
          style={[styles.container, styles.loadingContainer]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
        >
          <ActivityIndicator size="large" color={colors.primary} testID="loading-indicator" />
          <Text style={styles.loadingText}>Loading keyboard news...</Text>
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
          <View style={styles.headerTextContainer}>
            <Text style={styles.headerTitle}>Interest Checks</Text>
            <Text style={styles.headerSubtitle}>Trending threads</Text>
          </View>
        </View>
        
        <FlatList
          testID="news-list"
          data={newsItems}
          keyExtractor={(item) => `${item.title}-${item.createdDate}`}
          renderItem={renderNewsItem}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={{ height: spacing.xs }} />}
          ListEmptyComponent={() => (
            <View style={styles.emptyState}>
              <LinearGradient
                colors={[colors.surface, colors.surfaceSecondary]}
                style={styles.emptyGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Ionicons name="newspaper" size={48} color={colors.textTertiary} />
                <Text style={styles.emptyTitle}>No news found</Text>
                <Text style={styles.emptySubtitle}>
                  Check back later for updates
                </Text>
              </LinearGradient>
            </View>
          )}
        />
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  loadingText: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.md,
    textAlign: 'center',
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
    paddingBottom: spacing.sm,
  },
  headerTextContainer: {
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
  sectionSeparator: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.xs,
    opacity: 0.3,
  },
  subtleSeparator: {
    height: 1,
    backgroundColor: colors.surfaceTertiary,
    marginVertical: spacing.xs,
    opacity: 0.4,
  },
  listContainer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
    paddingTop: spacing.sm,
  },
  newsCard: {
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  newsCardGradient: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
  },
  newsHeader: {
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
  },
  titleRow: {
    marginBottom: spacing.xs / 2,
  },
  titleWithIcon: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  titleAccent: {
    width: 3,
    minHeight: 24,
    backgroundColor: colors.primary,
    borderRadius: 2,
    marginRight: spacing.sm,
    marginTop: 2,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 2,
  },
  newsTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    fontWeight: '700',
    fontSize: 18,
    flex: 1,
    lineHeight: 24,
  },
  linkIcon: {
    marginLeft: spacing.xs,
    padding: 2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  productTypeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  productTypeText: {
    ...typography.caption,
    color: colors.textTertiary,
    fontSize: 13,
    fontWeight: '600',
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  dateText: {
    ...typography.caption,
    color: colors.textTertiary,
    fontSize: 13,
    fontWeight: '500',
  },
  newsDescription: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    lineHeight: 18,
    marginBottom: spacing.xs / 2,
    fontSize: 14,
  },
  detailsContainer: {
    marginVertical: 0,
    gap: spacing.xs / 3,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailKey: {
    ...typography.caption,
    color: colors.textTertiary,
    fontWeight: '600',
    fontSize: 12,
  },
  detailValue: {
    ...typography.caption,
    color: colors.textSecondary,
    fontWeight: '500',
    fontSize: 12,
    flex: 1,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 0,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  priceLabel: {
    ...typography.caption,
    color: colors.textTertiary,
    fontWeight: '600',
    fontSize: 12,
  },
  priceValue: {
    ...typography.caption,
    color: colors.textSecondary,
    fontWeight: '700',
    fontSize: 12,
    fontFamily: 'monospace',
  },
  groupBuyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.surfaceTertiary,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  groupBuyLabel: {
    ...typography.caption,
    color: colors.textTertiary,
    fontWeight: '600',
    fontSize: 12,
  },
  groupBuyValue: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: '700',
    fontSize: 12,
    fontFamily: 'monospace',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.xl * 2,
  },
  emptyGradient: {
    padding: spacing.xl,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    width: '100%',
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  emptyTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    marginTop: spacing.md,
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  emptySubtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});

export default NewsScreen;