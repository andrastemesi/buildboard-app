import React, { useState, useEffect, useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  TextInput, 
  FlatList,
  ActivityIndicator,
  Modal,
  Alert,
  Keyboard,
  Pressable
} from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { colors, typography, spacing, borderRadius } from '../../constants/theme';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { getUserBadges } from '../../utils/userBadges';
import CustomModal from '../Shared/CustomModal';

const CommentItem = ({ comment, onDelete, onReport, onReportUser, currentUserId, onToggle, isOpen, onRequestCloseDropdown, notify }) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const [isReporting, setIsReporting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showReportCommentConfirm, setShowReportCommentConfirm] = useState(false);
  const [showReportUserConfirm, setShowReportUserConfirm] = useState(false);

  const handleToggleOptions = (isOpenNext) => {
    onToggle?.(isOpenNext);
  };
  
  const isOwnComment = comment.user?.id === currentUserId;
  
  const formatTimeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMs = now - date;
    const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInDays < 7) return `${diffInDays}d ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await onDelete(comment.id);
      setShowDeleteConfirm(false);
      handleToggleOptions(false);
      notify?.('Comment deleted', 'success');
    } catch (error) {
      const errorMessage = error?.response?.data?.message || error?.message || 'Failed to delete comment';
      notify?.(errorMessage, 'error');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleReportComment = async () => {
    setIsReporting(true);
    try {
      await onReport(comment.id);
      setShowReportCommentConfirm(false);
      handleToggleOptions(false);
      notify?.('Comment reported', 'success');
    } catch (error) {
      const errorMessage = error?.response?.data?.message || error?.message || 'Failed to report comment';
      notify?.(errorMessage, 'error');
    } finally {
      setIsReporting(false);
    }
  };

  const handleReportUser = async () => {
    setIsReporting(true);
    try {
      await onReportUser?.(comment.user?.id);
      setShowReportUserConfirm(false);
      handleToggleOptions(false);
      notify?.('User reported', 'success');
    } catch (error) {
      const errorMessage = error?.response?.data?.message || error?.message || 'Failed to report user';
      notify?.(errorMessage, 'error');
    } finally {
      setIsReporting(false);
    }
  };

  const username = comment.user?.username || 'Anonymous';

  return (
    <>
      <Pressable onPress={() => {
        if (isOpen) {
          handleToggleOptions(false);
        } else {
          onRequestCloseDropdown?.();
        }
      }}>
        <LinearGradient
          colors={[colors.surface, colors.surfaceSecondary]}
          style={styles.commentContainer}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.commentHeader}>
            <View style={styles.usernameWrapper}>
              <Text style={styles.username} numberOfLines={1} ellipsizeMode="tail">{username}</Text>
            </View>
            <Text style={styles.timeAgo}>{formatTimeAgo(comment.createdAt)}</Text>
            <TouchableOpacity
              style={styles.optionsButton}
              onPress={() => handleToggleOptions(!isOpen)}
              activeOpacity={0.7}
            >
              <Text style={styles.optionsText}>⋯</Text>
            </TouchableOpacity>
          </View>
          
          <Text style={styles.commentContent}>{comment.content}</Text>
        </LinearGradient>
      </Pressable>

      {/* Options Dropdown */}
      {isOpen && (
        <>
          <Pressable style={styles.globalDropdownOverlay} onPress={() => handleToggleOptions(false)} />
          <View style={styles.optionsDropdown}>
            <LinearGradient
              colors={[colors.surface, colors.surfaceSecondary]}
              style={styles.optionsDropdownGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              {isOwnComment ? (
                <TouchableOpacity
                  style={styles.dropdownOption}
                  onPress={() => {
                    setShowDeleteConfirm(true);
                    handleToggleOptions(false);
                  }}
                  activeOpacity={0.7}
                >
                  <Ionicons name="trash-outline" size={16} color={colors.error} />
                  <Text style={[styles.dropdownOptionText, { color: colors.error }]}>Delete comment</Text>
                </TouchableOpacity>
              ) : (
                <>
                  <TouchableOpacity
                    style={styles.dropdownOption}
                    onPress={() => {
                      setShowReportCommentConfirm(true);
                      handleToggleOptions(false);
                    }}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="flag-outline" size={16} color={colors.error} />
                    <Text style={[styles.dropdownOptionText, { color: colors.error }]}>Report comment</Text>
                  </TouchableOpacity>
                  {comment.user?.id && (
                    <TouchableOpacity
                      style={[styles.dropdownOption, styles.lastDropdownOption]}
                      onPress={() => {
                        setShowReportUserConfirm(true);
                        handleToggleOptions(false);
                      }}
                      activeOpacity={0.7}
                    >
                      <Ionicons name="person-remove-outline" size={16} color={colors.error} />
                      <Text style={[styles.dropdownOptionText, { color: colors.error }]}>Report user</Text>
                    </TouchableOpacity>
                  )}
                </>
              )}
            </LinearGradient>
          </View>
        </>
      )}

      {/* Delete Confirmation Modal */}
      <CustomModal
        visible={showDeleteConfirm}
        title="Delete Comment"
        message="Are you sure you want to delete this comment? This action cannot be undone."
        confirmText={isDeleting ? "Deleting..." : "Delete"}
        cancelText="Cancel"
        destructive={true}
        loading={isDeleting}
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteConfirm(false)}
      />

      {/* Report Comment Confirmation Modal */}
      <CustomModal
        visible={showReportCommentConfirm}
        title="Report Comment"
        message="Report this comment as inappropriate? You won't see it again."
        confirmText={isReporting ? "Reporting..." : "Report"}
        cancelText="Cancel"
        destructive={true}
        loading={isReporting}
        onConfirm={handleReportComment}
        onCancel={() => setShowReportCommentConfirm(false)}
      />

      {/* Report User Confirmation Modal */}
      <CustomModal
        visible={showReportUserConfirm}
        title="Report User"
        message={`Report ${username}? You won't see any content from this user again.`}
        confirmText={isReporting ? "Reporting..." : "Report"}
        cancelText="Cancel"
        destructive={true}
        loading={isReporting}
        onConfirm={handleReportUser}
        onCancel={() => setShowReportUserConfirm(false)}
      />
    </>
  );
};

export default function FullScreenComments({ 
  visible,
  onClose,
  buildName,
  buildId, 
  comments, 
  commentCount,
  loading, 
  onLoadComments,
  onCreateComment,
  onDeleteComment,
  onReportComment,
  onReportUser,
  onRefresh,
}) {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [newComment, setNewComment] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isPosting, setIsPosting] = useState(false);
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const [localToast, setLocalToast] = useState({ visible: false, message: '', type: 'success' });

  const handleDropdownToggle = (targetId, isOpen) => {
    setOpenDropdownId(isOpen ? targetId : null);
  };

  const showLocalToast = (message, type = 'success') => {
    setLocalToast({ visible: true, message, type });
    setTimeout(() => setLocalToast({ visible: false, message: '', type: 'success' }), 3000);
  };
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showInput, setShowInput] = useState(false);
  const [sortOrder, setSortOrder] = useState('newest'); // 'newest' or 'oldest'
  const flatListRef = useRef(null);
  const textInputRef = useRef(null);
  const [keyboardVisible, setKeyboardVisible] = useState(false);

  useEffect(() => {
    if (visible && comments.length === 0) {
      onLoadComments(buildId);
    }
  }, [visible]);

  useEffect(() => {
    if (showInput && textInputRef.current) {
      setTimeout(() => {
        textInputRef.current?.focus();
      }, 100);
    }
  }, [showInput]);

  useEffect(() => {
    if (Keyboard && Keyboard.addListener) {
      const showSub = Keyboard.addListener('keyboardDidShow', () => setKeyboardVisible(true));
      const hideSub = Keyboard.addListener('keyboardDidHide', () => setKeyboardVisible(false));
      return () => {
        showSub.remove();
        hideSub.remove();
      };
    }
  }, []);

  const handleSubmitComment = async () => {
    Keyboard.dismiss();
    
    if (!newComment.trim()) {
      setTimeout(() => showLocalToast('Please enter a comment', 'error'), 100);
      return;
    }

    if (newComment.trim().length > 150) {
      setTimeout(() => showLocalToast('Comment cannot exceed 150 characters', 'error'), 100);
      return;
    }

    setIsSubmitting(true);
    try {
      await onCreateComment(buildId, newComment.trim());
      setNewComment('');
      setShowInput(false);
      setTimeout(() => showLocalToast('Comment added successfully!', 'success'), 100);
      
      if (sortOrder === 'newest') {
        flatListRef.current?.scrollToOffset({ offset: 0, animated: true });
      }
    } catch (error) {
      const errorMessage = error?.response?.data?.message || error?.message || 'Failed to add comment';
      setTimeout(() => showLocalToast(errorMessage, 'error'), 100);
    } finally {
      setIsSubmitting(false);
    }
  };


  const displayedComments = sortOrder === 'newest' 
    ? comments 
    : [...comments].reverse();

  const renderCommentItem = ({ item }) => (
    <CommentItem
      comment={item}
      onDelete={onDeleteComment}
      onReport={onReportComment}
      onReportUser={onReportUser}
      currentUserId={user?.id}
      onToggle={(isOpen) => handleDropdownToggle(item.id, isOpen)}
      isOpen={openDropdownId === item.id}
      onRequestCloseDropdown={() => setOpenDropdownId(null)}
      notify={showLocalToast}
    />
  );

  const renderHeader = () => (
    <View style={styles.headerContent}>
      <View style={styles.headerRow}>
        <View style={styles.titleSection}>
          <Text style={styles.modalTitle}>Comments</Text>
          <View style={styles.commentCount}>
            <Text style={styles.commentCountText}>
              {commentCount || 0}
            </Text>
          </View>
        </View>
        
        <TouchableOpacity
          style={styles.refreshButton}
          onPress={async () => {
            setOpenDropdownId(null);
            setIsRefreshing(true);
            try {
              await onRefresh(buildId);
            } finally {
              setIsRefreshing(false);
            }
          }}
          activeOpacity={0.8}
          disabled={isRefreshing}
        >
          {isRefreshing ? (
            <ActivityIndicator size="small" color={colors.textSecondary} />
          ) : (
            <Ionicons name="refresh-outline" size={16} color={colors.textSecondary} />
          )}
        </TouchableOpacity>
      </View>
      
      <View style={styles.controlsRow}>
        {user && (
          <TouchableOpacity
            style={styles.addCommentButton}
            onPress={() => {
              setOpenDropdownId(null);
              setShowInput(!showInput);
            }}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={colors.gradientPrimary}
              style={styles.addCommentGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Ionicons name="add-circle-outline" size={18} color={colors.textPrimary} />
              <Text style={styles.addCommentText}>Add comment</Text>
            </LinearGradient>
          </TouchableOpacity>
        )}
        
        <View style={styles.sortChipContainer}>
          <TouchableOpacity
            style={styles.sortChip}
            onPress={() => {
              setOpenDropdownId(null);
              setSortOrder(sortOrder === 'newest' ? 'oldest' : 'newest');
            }}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={[colors.surface, colors.surfaceSecondary]}
              style={styles.sortChipGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Text style={styles.sortChipText}>
                {sortOrder === 'newest' ? '🕐 Newest' : '⏳ Oldest'}
              </Text>
              <Text style={styles.sortChipArrow}>⇅</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
      
      {showInput && user && (
        <View style={styles.inputContainer}>
          <TextInput
            ref={textInputRef}
            style={styles.textInput}
            placeholder="Share your thoughts..."
            placeholderTextColor={colors.textSecondary}
            value={newComment}
            onChangeText={setNewComment}
            multiline
            maxLength={150}
            textAlignVertical="top"
            blurOnSubmit={false}
            returnKeyType="default"
            enablesReturnKeyAutomatically={false}
          />
          <View style={styles.inputActions}>
            <Text style={styles.charCount}>
              {newComment.length}/150
            </Text>
            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => {
                  setShowInput(false);
                  setNewComment('');
                }}
                activeOpacity={0.8}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.submitButton, 
                  (!newComment.trim() || isSubmitting) && styles.submitButtonDisabled
                ]}
                onPress={handleSubmitComment}
                disabled={isSubmitting || !newComment.trim()}
                activeOpacity={0.8}
              >
                {isSubmitting ? (
                  <ActivityIndicator size="small" color={colors.textSecondary} />
                ) : (
                  <Text style={styles.submitButtonText}>Post</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
    </View>
  );

  const renderFooter = () => {
    return (
      <View style={styles.endOfComments}>
        <Text style={styles.endOfCommentsText}>
          {comments.length === 0 
            ? (loading ? "Loading comments..." : "No comments yet. Wanna be the first?") 
            : "That's all the comments!"}
        </Text>
      </View>
    );
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="fullScreen"
      transparent={false}
      statusBarTranslucent={false}
      onRequestClose={onClose}
    >
      <SafeAreaProvider>
        <LinearGradient
          colors={colors.gradientBackground}
          style={styles.container}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
        >
          <StatusBar style="light" />
          <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
              <View style={styles.container}>
                <LinearGradient
                  colors={[colors.surface, colors.surfaceSecondary]}
                  style={styles.header}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <TouchableOpacity
                    style={styles.closeButton}
                    onPress={() => {
                      setOpenDropdownId(null);
                      onClose();
                    }}
                    activeOpacity={0.8}
                  >
                    <Ionicons name="close" size={24} color={colors.textPrimary} />
                  </TouchableOpacity>
                  <Text style={styles.headerTitle} numberOfLines={1} ellipsizeMode="tail">
                    {buildName || 'Comments'}
                  </Text>
                  <View style={styles.headerSpacer} />
                </LinearGradient>

                {renderHeader()}

                <FlatList
                  ref={flatListRef}
                  data={displayedComments}
                  renderItem={renderCommentItem}
                  keyExtractor={(item) => item.id.toString()}
                  ListFooterComponent={renderFooter}
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={[styles.flatListContent, keyboardVisible ? { paddingBottom: 0 } : null]}
                  onEndReachedThreshold={0.1}
                  keyboardShouldPersistTaps="handled"
                  keyboardDismissMode="none"
                  style={styles.commentsList}
                />
              </View>
          </SafeAreaView>

          {localToast.visible && (
            <View style={styles.localToastContainer}>
              <LinearGradient
                colors={localToast.type === 'error' ? [colors.error, colors.error + '90'] : [colors.success, colors.success + '90']}
                style={styles.localToast}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Ionicons 
                  name={localToast.type === 'error' ? 'alert-circle-outline' : 'checkmark-circle-outline'} 
                  size={20} 
                  color={colors.textPrimary} 
                  style={styles.localToastIcon}
                />
                <Text style={styles.localToastText}>{localToast.message}</Text>
              </LinearGradient>
            </View>
          )}

        </LinearGradient>
      </SafeAreaProvider>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  closeButton: {
    padding: spacing.xs,
  },
  headerTitle: {
    ...typography.h2,
    color: colors.textPrimary,
    flex: 1,
    textAlign: 'center',
  },
  headerSpacer: {
    width: 40, // Match close button width
  },
  flatListContent: {
    paddingBottom: spacing.md,
  },
  headerContent: {
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  titleSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  modalTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    marginRight: spacing.md,
  },
  commentCount: {
    backgroundColor: colors.surfaceTertiary,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  commentCountText: {
    ...typography.caption,
    color: colors.textSecondary,
    fontFamily: 'monospace',
    fontWeight: '600',
  },
  refreshButton: {
    padding: spacing.sm,
    backgroundColor: colors.surfaceTertiary,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },
  addCommentButton: {
    flex: 0.6, // Made smaller
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  addCommentGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  addCommentText: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    fontWeight: '600',
    fontSize: 14,
  },
  sortChipContainer: {
    position: 'relative',
    flex: 0.5, // Made larger
  },
  sortChip: {
    borderRadius: borderRadius.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sortChipGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.xs,
  },
  sortChipText: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: '600',
    fontSize: 12,
  },
  sortChipArrow: {
    ...typography.caption,
    color: colors.textSecondary,
    fontSize: 10,
  },
  inputContainer: {
    marginTop: spacing.xs,
  },
  textInput: {
    backgroundColor: colors.surfaceTertiary,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    ...typography.body,
    color: colors.textPrimary,
    borderWidth: 1,
    borderColor: colors.border,
    height: 80,
    textAlignVertical: 'top',
  },
  inputActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  charCount: {
    ...typography.caption,
    color: colors.textSecondary,
    fontFamily: 'monospace',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  cancelButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.surfaceTertiary,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cancelButtonText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  submitButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.primary,
    borderRadius: borderRadius.sm,
    minWidth: 60,
    alignItems: 'center',
  },
  submitButtonDisabled: {
    backgroundColor: colors.surfaceSecondary,
    opacity: 0.7,
  },
  submitButtonText: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  commentContainer: {
    marginHorizontal: spacing.md,
    marginVertical: spacing.sm,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  commentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
    gap: spacing.sm,
  },
  usernameWrapper: {
    flex: 1,
    minWidth: 0,
    marginRight: spacing.sm,
  },
  username: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: '700',
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
    paddingBottom: 2,
    alignSelf: 'flex-start',
  },
  timeAgo: {
    ...typography.caption,
    color: colors.textSecondary,
    fontFamily: 'monospace',
    flexShrink: 0, // Don't allow time to shrink
  },
  optionsButton: {
    padding: spacing.xs,
    backgroundColor: colors.surfaceTertiary,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    minWidth: 24,
    alignItems: 'center',
    flexShrink: 0, // Don't allow button to shrink
  },
  optionsText: {
    ...typography.caption,
    color: colors.textSecondary,
    fontWeight: '700',
  },
  commentContent: {
    ...typography.body,
    color: colors.textPrimary,
    lineHeight: 22,
  },
  loadMoreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    marginHorizontal: spacing.md,
    marginVertical: spacing.sm,
    backgroundColor: colors.surfaceTertiary,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  loadMoreText: {
    ...typography.body,
    color: colors.primary,
    fontWeight: '600',
    marginLeft: spacing.xs,
  },
  endOfComments: {
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  endOfCommentsText: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  commentsList: {
    flex: 1,
  },
  // Dropdown styles
  dropdownOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 998,
    backgroundColor: 'transparent',
  },
  optionsDropdown: {
    position: 'absolute',
    top: 44,
    right: 8,
    width: 190,
    borderRadius: borderRadius.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 10,
    zIndex: 999,
  },
  optionsDropdownGradient: {
    paddingVertical: spacing.xs,
  },
  dropdownOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: spacing.sm,
  },
  lastDropdownOption: {
    borderBottomWidth: 0,
  },
  dropdownOptionText: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    fontWeight: '600',
    flex: 1,
  },
  globalDropdownOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 995,
    backgroundColor: 'transparent',
  },
  // Local toast styles
  localToastContainer: {
    position: 'absolute',
    bottom: spacing.md,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 1000,
    paddingHorizontal: spacing.md,
  },
  localToast: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
    maxWidth: '90%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 8,
  },
  localToastIcon: {
    marginRight: spacing.sm,
  },
  localToastText: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: '600',
    flex: 1,
  },
});