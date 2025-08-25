import React, { useState } from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import FullScreenComments from './FullScreenComments';
import { colors } from '../../constants/theme';

const CommentSection = ({
  buildId,
  buildName,
  comments = [],
  onCreateComment,
  onDeleteComment,
  onReportComment,
  onReportUser,
  onRefresh,
  onLoadMoreComments,
  loading,
  commentCount,
  user,
}) => {
  const [isCommentsVisible, setIsCommentsVisible] = useState(false);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.commentButton}
        onPress={() => setIsCommentsVisible(true)}
        testID="open-comments"
      >
        <Ionicons name="chatbubble-outline" size={20} color={colors.textPrimary} />
        <Text style={styles.commentCount}>{commentCount || 0}</Text>
      </TouchableOpacity>

      <FullScreenComments
        visible={isCommentsVisible}
        onClose={() => setIsCommentsVisible(false)}
        buildId={buildId}
        buildName={buildName}
        comments={comments}
        onCreateComment={onCreateComment}
        onDeleteComment={onDeleteComment}
        onReportComment={onReportComment}
        onReportUser={onReportUser}
        onRefresh={onRefresh}
        onLoadMoreComments={onLoadMoreComments}
        loading={loading}
        commentCount={commentCount}
        user={user}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  commentButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
  },
  commentCount: {
    marginLeft: 4,
    color: colors.textPrimary,
    fontSize: 14,
  },
});

export default CommentSection; 