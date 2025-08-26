import React, { createContext, useState, useContext, useEffect } from 'react';
import { getMyBuilds, getGalleryBuilds, createBuild, updateBuild, deleteBuild as apiDeleteBuild } from '../api/builds';
import { voteAPI } from '../api/vote';
import { reportAPI } from '../api/report';
import { commentsAPI } from '../api/comments';
import { useToast } from './ToastContext';
import { registerProfileUpdateCallback } from './AuthContext';

export const BuildLogContext = createContext();

export function BuildLogProvider({ children }) {
  const [buildLogs, setBuildLogs] = useState([]);
  const [galleryBuilds, setGalleryBuilds] = useState([]);
  const [userBuilds, setUserBuilds] = useState([]); // Builds from user profiles
  const [loading, setLoading] = useState(false); // Only for initial data fetching
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [buildActionLoading, setBuildActionLoading] = useState(false); // For add/edit/delete operations
  const [galleryPagination, setGalleryPagination] = useState({
    hasNextPage: false,
    totalCount: 0,
    cursor: null
  });
  
  // Comment-related state
  const [comments, setComments] = useState({}); // Keyed by buildId
  const [commentsLoading, setCommentsLoading] = useState(false);
  
  const { showToast } = useToast();

  // Register for profile update notifications
  useEffect(() => {
    const unregister = registerProfileUpdateCallback(updateUserProfile);
    return unregister; // Cleanup on unmount
  }, []);

  const fetchBuildLogs = async () => {
    setLoading(true);
    try {
      const response = await getMyBuilds();
      setBuildLogs(response.data);
      // Clear comments cache when build logs are refetched to ensure username consistency
      setComments({});
    } catch (error) {
      showToast('Failed to fetch your builds', 'error');
    } finally {
      setLoading(false);
    }
  };

  const fetchGalleryBuilds = async (sort = 'newest', isRefresh = false, loadMore = false) => {
    // Use cursor-based pagination for all sorting types
    const cursor = loadMore ? galleryPagination.cursor : null;
    
    // Smart limit calculation: if current gallery has odd number of builds, fetch 11 to make it even
    // For initial load and refresh, use 10. For load more, adjust based on current count.
    let limit = 10;
    if (loadMore && galleryBuilds.length % 2 === 1) {
      limit = 11; // Fetch one extra to make total even
    }
    
    if (loadMore) {
      setLoadingMore(true);
    } else if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    
    try {
      const response = await getGalleryBuilds(sort, limit, cursor);
      const { builds, pagination } = response.data;
      
      if (loadMore) {
        // Append new builds to existing ones, filtering out duplicates
        setGalleryBuilds(prev => {
          const existingIds = new Set(prev.map(build => build.id));
          const newBuilds = builds.filter(build => !existingIds.has(build.id));
          const combinedBuilds = [...prev, ...newBuilds];

          // Memory management: keep list size stable by removing at most
          // as many items as we added. This prevents jumps at the end.
          const MAX_BUILDS_IN_MEMORY = 100;
          if (combinedBuilds.length > MAX_BUILDS_IN_MEMORY) {
            const excess = combinedBuilds.length - MAX_BUILDS_IN_MEMORY;
            const deleteCount = Math.min(excess, newBuilds.length);
            return combinedBuilds.slice(deleteCount);
          }

          return combinedBuilds;
        });
      } else {
        // Replace builds (for refresh or sort change)
        setGalleryBuilds(builds);
        // Clear comments cache when gallery builds are refetched to ensure username consistency
        setComments({});
      }
      
      setGalleryPagination(pagination);
    } catch (error) {
      showToast('Failed to fetch the gallery', 'error');
    } finally {
      setLoading(false);
      setRefreshing(false);
      // Delay clearing loadingMore to allow FlatList to settle and avoid repeated onEndReached triggers
      if (loadMore) {
        setTimeout(() => setLoadingMore(false), 400);
      } else {
        setLoadingMore(false);
      }
    }
  };

  const addBuildLog = async (buildData) => {
    setBuildActionLoading(true);
    try {
      const response = await createBuild(buildData);
      setBuildLogs((prev) => [...prev, response.data]);
      showToast('Build created successfully!', 'success');
    } catch (error) {
      // Check if the error is due to build limit
      if (error.response?.status === 400 && error.response?.data?.message?.includes('maximum limit')) {
        showToast('You have reached the maximum limit of 30 builds', 'error');
      } else {
        showToast('Failed to create build', 'error');
      }
    } finally {
      setBuildActionLoading(false);
    }
  };

  const editBuildLog = async (id, buildData) => {
    setBuildActionLoading(true);
    try {
      const response = await updateBuild(id, buildData);
      setBuildLogs((prev) =>
        prev.map((log) => (log.id === id ? response.data : log))
      );
      // Update the build in gallery if it exists there
      setGalleryBuilds((prev) =>
        prev.map((build) => (build.id === id ? { ...build, ...response.data } : build))
      );
      showToast('Build updated successfully!', 'success');
    } catch (error) {
      showToast('Failed to update build', 'error');
    } finally {
      setBuildActionLoading(false);
    }
  };

  const deleteBuildLog = async (id) => {
    setBuildActionLoading(true);
    try {
      await apiDeleteBuild(id);
      setBuildLogs((prev) => prev.filter((log) => log.id !== id));
      // Remove the build from gallery if it exists there
      setGalleryBuilds((prev) => prev.filter((build) => build.id !== id));
      showToast('Build deleted', 'success');
    } catch (error) {
      showToast('Failed to delete build', 'error');
    } finally {
      setBuildActionLoading(false);
    }
  };

  const toggleVote = async (buildId) => {
    // Optimistically update the UI
    const updateBuildVote = (builds, buildId, isAdding) => {
      return builds.map(build => {
        if (build.id === buildId) {
          return {
            ...build,
            voteCount: isAdding ? (build.voteCount || 0) + 1 : Math.max((build.voteCount || 0) - 1, 0),
            isVotedByUser: isAdding,
          };
        }
        return build;
      });
    };

    // Find current vote status from all contexts
    const currentBuild = galleryBuilds.find(build => build.id === buildId) || 
                        buildLogs.find(build => build.id === buildId) ||
                        userBuilds.find(build => build.id === buildId);
    const wasVoted = currentBuild?.isVotedByUser || false;
    const isAdding = !wasVoted;

    // Optimistic update across all contexts
    setGalleryBuilds(prev => updateBuildVote(prev, buildId, isAdding));
    setBuildLogs(prev => updateBuildVote(prev, buildId, isAdding));
    setUserBuilds(prev => updateBuildVote(prev, buildId, isAdding));

    try {
      const result = await voteAPI.toggleVote(buildId);
      // If the API response doesn't match our optimistic update, correct it
      if (result.voted !== isAdding) {
        setGalleryBuilds(prev => updateBuildVote(prev, buildId, result.voted));
        setBuildLogs(prev => updateBuildVote(prev, buildId, result.voted));
        setUserBuilds(prev => updateBuildVote(prev, buildId, result.voted));
      }
    } catch (error) {
      // Rollback optimistic update on error
      setGalleryBuilds(prev => updateBuildVote(prev, buildId, wasVoted));
      setBuildLogs(prev => updateBuildVote(prev, buildId, wasVoted));
      setUserBuilds(prev => updateBuildVote(prev, buildId, wasVoted));
    }
  };

  const reportBuild = async (buildId) => {
    try {
      const result = await reportAPI.toggleReport(buildId);
      
      // Remove the reported build from gallery (user will never see it again)
      setGalleryBuilds(prev => prev.filter(build => build.id !== buildId));
      setBuildLogs(prev => prev.filter(build => build.id !== buildId));

      // Show success toast
      showToast('Build reported successfully', 'success');
      return true;
    } catch (error) {
      // Handle error messages
      if (error.response?.status === 400 && error.response?.data?.message?.includes('already reported')) {
        showToast('You have already reported this build', 'error');
      } else if (error.response?.status === 400 && error.response?.data?.message?.includes('your own build')) {
        showToast('You cannot report your own build', 'error');
      } else if (error.response?.status === 404) {
        showToast('Build no longer available', 'error');
      } else if (error.response?.status === 429) {
        showToast('Please wait before reporting again', 'error');
      } else if (error.request) {
        showToast('No internet connection, please try again', 'error');
      } else {
        showToast('Unable to report build, please try again', 'error');
      }
      return false;
    }
  };

  const reportUser = async (userId) => {
    try {
      const result = await reportAPI.reportUser(userId);
      
      // Remove ALL builds from this user from gallery and buildLogs
      setGalleryBuilds(prev => prev.filter(build => build.userId !== userId));
      setBuildLogs(prev => prev.filter(build => build.userId !== userId));

      // Show success toast
      showToast('User reported successfully', 'success');
      return true;
    } catch (error) {
      // Handle error messages
      if (error.response?.status === 400 && error.response?.data?.message?.includes('already reported')) {
        showToast('You have already reported this user', 'error');
      } else if (error.response?.status === 400 && error.response?.data?.message?.includes('yourself')) {
        showToast('You cannot report yourself', 'error');
      } else if (error.response?.status === 404) {
        showToast('User no longer available', 'error');
      } else if (error.response?.status === 429) {
        showToast('Please wait before reporting again', 'error');
      } else if (error.request) {
        showToast('No internet connection, please try again', 'error');
      } else {
        showToast('Unable to report user, please try again', 'error');
      }
      return false;
    }
  };

  const fetchComments = async (buildId) => {
    setCommentsLoading(true);
    try {
      const response = await commentsAPI.getComments(buildId);
      setComments(prev => ({
        ...prev,
        [buildId]: response.comments || []
      }));

      // Update comment count in builds when fetching comments (e.g., during refresh)
      if (response.total !== undefined) {
        const updateCommentCount = (builds) => builds.map(build => 
          build.id === buildId 
            ? { ...build, commentCount: response.total }
            : build
        );
        
        setBuildLogs(updateCommentCount);
        setGalleryBuilds(updateCommentCount);
      }

      return response;
    } catch (error) {
      showToast('Failed to load comments', 'error');
      
      // Return empty state but don't crash the UI
      return { 
        comments: [], 
        total: 0
      };
    } finally {
      setCommentsLoading(false);
    }
  };

  const addComment = async (buildId, content) => {
    try {
      const newComment = await commentsAPI.createComment(buildId, content);
      
      // Add the new comment to the state
      setComments(prev => ({
        ...prev,
        [buildId]: [newComment, ...(prev[buildId] || [])]
      }));

      // Update comment count in builds
      const updateCommentCount = (builds) => builds.map(build => 
        build.id === buildId 
          ? { ...build, commentCount: (build.commentCount || 0) + 1 }
          : build
      );
      
      setBuildLogs(updateCommentCount);
      setGalleryBuilds(updateCommentCount);
      setUserBuilds(updateCommentCount);

      return newComment;
    } catch (error) {
      const errorMessage = error?.response?.data?.message || error?.message || 'Failed to add comment';
      showToast(errorMessage, 'error');
      throw new Error(errorMessage);
    }
  };

  const deleteComment = async (buildId, commentId) => {
    try {
      await commentsAPI.deleteComment(commentId);
      
      // Remove the comment from state
      setComments(prev => ({
        ...prev,
        [buildId]: (prev[buildId] || []).filter(comment => comment.id !== commentId)
      }));

      // Update comment count in builds
      const updateCommentCount = (builds) => builds.map(build => 
        build.id === buildId 
          ? { ...build, commentCount: Math.max((build.commentCount || 0) - 1, 0) }
          : build
      );
      
      setBuildLogs(updateCommentCount);
      setGalleryBuilds(updateCommentCount);
      setUserBuilds(updateCommentCount);

      showToast('Comment deleted', 'success');
      return true;
    } catch (error) {
      if (error.response?.status === 404) {
        showToast('Comment not found', 'error');
      } else if (error.response?.status === 403) {
        showToast('You can only delete your own comments', 'error');
      } else {
        showToast('Failed to delete comment', 'error');
      }
      return false;
    }
  };

  const reportComment = async (buildId, commentId) => {
    try {
      await commentsAPI.reportComment(commentId);
      
      // Remove the reported comment from state (user won't see it again)
      setComments(prev => ({
        ...prev,
        [buildId]: (prev[buildId] || []).filter(comment => comment.id !== commentId)
      }));

      // Update comment count in builds (decrease by 1)
      const updateCommentCount = (builds) => builds.map(build => 
        build.id === buildId 
          ? { ...build, commentCount: Math.max((build.commentCount || 0) - 1, 0) }
          : build
      );
      
      setBuildLogs(updateCommentCount);
      setGalleryBuilds(updateCommentCount);

      showToast('Comment reported successfully', 'success');
      return true;
    } catch (error) {
      if (error.response?.status === 400 && error.response?.data?.message?.includes('already reported')) {
        showToast('You have already reported this comment', 'error');
      } else if (error.response?.status === 400 && error.response?.data?.message?.includes('your own comment')) {
        showToast('You cannot report your own comment', 'error');
      } else if (error.response?.status === 404) {
        showToast('Comment not found', 'error');
      } else {
        showToast('Failed to report comment', 'error');
      }
      return false;
    }
  };

  const reportCommentUser = async (reportedUserId) => {
    try {
      await commentsAPI.reportUser(reportedUserId);
      
      // Track comment counts removed per build
      const commentCountsRemoved = {};
      
      // Remove ALL comments from this user from all builds
      setComments(prev => {
        const updatedComments = {};
        Object.keys(prev).forEach(buildId => {
          const originalComments = prev[buildId] || [];
          const filteredComments = originalComments.filter(comment => comment.user.id !== reportedUserId);
          const removedCount = originalComments.length - filteredComments.length;
          
          updatedComments[buildId] = filteredComments;
          
          // Track how many comments were removed from this build
          if (removedCount > 0) {
            commentCountsRemoved[buildId] = removedCount;
          }
        });
        return updatedComments;
      });

      // Update comment counts in builds based on removed comments
      const updateCommentCounts = (builds) => builds.map(build => {
        const removedCount = commentCountsRemoved[build.id] || 0;
        if (removedCount > 0) {
          return {
            ...build,
            commentCount: Math.max((build.commentCount || 0) - removedCount, 0)
          };
        }
        return build;
      });

      // Remove ALL builds from this user from gallery and buildLogs, and update comment counts
      setGalleryBuilds(prev => updateCommentCounts(prev.filter(build => build.userId !== reportedUserId)));
      setBuildLogs(prev => updateCommentCounts(prev.filter(build => build.userId !== reportedUserId)));

      showToast('User reported successfully', 'success');
      return true;
    } catch (error) {
      if (error.response?.status === 400 && error.response?.data?.message?.includes('already reported')) {
        showToast('You have already reported this user', 'error');
      } else if (error.response?.status === 400 && error.response?.data?.message?.includes('yourself')) {
        showToast('You cannot report yourself', 'error');
      } else if (error.response?.status === 404) {
        showToast('User not found', 'error');
      } else {
        showToast('Failed to report user', 'error');
      }
      return false;
    }
  };

  const refreshComments = async (buildId) => {
    return fetchComments(buildId);
  };

  const updateUserProfile = (userId, updatedUserData) => {
    // Update username in gallery builds if they belong to the user
    setGalleryBuilds(prev => 
      prev.map(build => 
        build.user.id === userId 
          ? { 
              ...build, 
              user: { 
                ...build.user, 
                ...updatedUserData // This will include username, profilePicture, etc.
              } 
            }
          : build
      )
    );

    // Update username in user's own build logs
    setBuildLogs(prev => 
      prev.map(build => 
        build.userId === userId 
          ? { 
              ...build, 
              user: build.user ? {
                ...build.user,
                ...updatedUserData
              } : undefined
            }
          : build
      )
    );
  };

  // User builds management functions
  const addUserBuild = (build) => {
    setUserBuilds(prev => {
      // Avoid duplicates
      if (prev.find(b => b.id === build.id)) return prev;
      return [...prev, build];
    });
  };

  const removeUserBuilds = (userId) => {
    // Before removing, sync any vote/comment changes to other contexts
    const userBuildsToRemove = userBuilds.filter(build => build.user?.id === userId);
    
    userBuildsToRemove.forEach(userBuild => {
      // Update galleryBuilds if this build exists there
      setGalleryBuilds(prev => prev.map(galleryBuild => 
        galleryBuild.id === userBuild.id 
          ? { ...galleryBuild, voteCount: userBuild.voteCount, isVotedByUser: userBuild.isVotedByUser, commentCount: userBuild.commentCount, comments: userBuild.comments }
          : galleryBuild
      ));
      
      // Update buildLogs if this build exists there  
      setBuildLogs(prev => prev.map(logBuild => 
        logBuild.id === userBuild.id
          ? { ...logBuild, voteCount: userBuild.voteCount, isVotedByUser: userBuild.isVotedByUser, commentCount: userBuild.commentCount, comments: userBuild.comments }
          : logBuild
      ));
    });
    
    // Remove all builds from this user
    setUserBuilds(prev => prev.filter(build => build.user?.id !== userId));
  };

  return (
    <BuildLogContext.Provider
      value={{
        buildLogs,
        galleryBuilds,
        userBuilds,
        loading,
        refreshing,
        loadingMore,
        buildActionLoading,
        galleryPagination,
        fetchBuildLogs,
        fetchGalleryBuilds,
        addBuildLog,
        editBuildLog,
        deleteBuildLog,
        toggleVote,
        reportBuild,
        reportUser,
        updateUserProfile,
        // User builds functions
        addUserBuild,
        removeUserBuilds,
        // Comment functions
        comments,
        commentsLoading,
        fetchComments,
        addComment,
        deleteComment,
        reportComment,
        reportCommentUser,
        refreshComments,
      }}
    >
      {children}
    </BuildLogContext.Provider>
  );
}

export const useBuildLogs = () => useContext(BuildLogContext);
