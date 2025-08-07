import React, { createContext, useState, useContext, useEffect } from 'react';
import { getMyBuilds, getGalleryBuilds, createBuild, updateBuild, deleteBuild as apiDeleteBuild } from '../api/builds';
import { voteAPI } from '../api/vote';
import { reportAPI } from '../api/report';
import { useToast } from './ToastContext';
import { registerProfileUpdateCallback } from './AuthContext';

export const BuildLogContext = createContext();

export function BuildLogProvider({ children }) {
  const [buildLogs, setBuildLogs] = useState([]);
  const [galleryBuilds, setGalleryBuilds] = useState([]);
  const [loading, setLoading] = useState(false); // Only for initial data fetching
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [buildActionLoading, setBuildActionLoading] = useState(false); // For add/edit/delete operations
  const [galleryPagination, setGalleryPagination] = useState({
    hasNextPage: false,
    totalCount: 0,
    cursor: null
  });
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
    } catch (error) {
      showToast('Failed to fetch your builds', 'error');
    } finally {
      setLoading(false);
    }
  };

  const fetchGalleryBuilds = async (sort = 'newest', isRefresh = false, loadMore = false) => {
    // Use cursor-based pagination for all sorting types
    const cursor = loadMore ? galleryPagination.cursor : null;
    
    if (loadMore) {
      setLoadingMore(true);
    } else if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    
    try {
      const response = await getGalleryBuilds(sort, 10, cursor);
      const { builds, pagination } = response.data;
      
      if (loadMore) {
        // Append new builds to existing ones, filtering out duplicates
        setGalleryBuilds(prev => {
          const existingIds = new Set(prev.map(build => build.id));
          const newBuilds = builds.filter(build => !existingIds.has(build.id));
          const allBuilds = [...prev, ...newBuilds];
          
          // Memory management: keep only the last 100 builds to prevent memory issues
          const MAX_BUILDS_IN_MEMORY = 100;
          if (allBuilds.length > MAX_BUILDS_IN_MEMORY) {
            return allBuilds.slice(-MAX_BUILDS_IN_MEMORY);
          }
          
          return allBuilds;
        });
      } else {
        // Replace builds (for refresh or sort change)
        setGalleryBuilds(builds);
      }
      
      setGalleryPagination(pagination);
    } catch (error) {
      showToast('Failed to fetch the gallery', 'error');
    } finally {
      setLoading(false);
      setRefreshing(false);
        setLoadingMore(false);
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

    // Find current vote status
    const currentBuild = galleryBuilds.find(build => build.id === buildId) || buildLogs.find(build => build.id === buildId);
    const wasVoted = currentBuild?.isVotedByUser || false;
    const isAdding = !wasVoted;

    // Optimistic update
    setGalleryBuilds(prev => updateBuildVote(prev, buildId, isAdding));
    setBuildLogs(prev => updateBuildVote(prev, buildId, isAdding));

    try {
      const result = await voteAPI.toggleVote(buildId);
      // If the API response doesn't match our optimistic update, correct it
      if (result.voted !== isAdding) {
        setGalleryBuilds(prev => updateBuildVote(prev, buildId, result.voted));
        setBuildLogs(prev => updateBuildVote(prev, buildId, result.voted));
      }
    } catch (error) {
      // Rollback optimistic update on error
      setGalleryBuilds(prev => updateBuildVote(prev, buildId, wasVoted));
      setBuildLogs(prev => updateBuildVote(prev, buildId, wasVoted));
    }
  };

  const toggleReport = async (buildId) => {
    const updateBuildReport = (builds, buildId, isReporting) => {
      return builds.map(build => {
        if (build.id === buildId) {
          return {
            ...build,
            isReportedByUser: isReporting,
          };
        }
        return build;
      });
    };

    // Find current report status
    const currentBuild = galleryBuilds.find(build => build.id === buildId) || buildLogs.find(build => build.id === buildId);
    const wasReported = currentBuild?.isReportedByUser || false;
    const isReporting = !wasReported;

    // Optimistic update
    setGalleryBuilds(prev => updateBuildReport(prev, buildId, isReporting));
    setBuildLogs(prev => updateBuildReport(prev, buildId, isReporting));

    try {
      const result = await reportAPI.toggleReport(buildId);
      // If the API response doesn't match our optimistic update, correct it
      if (result.reported !== isReporting) {
        setGalleryBuilds(prev => updateBuildReport(prev, buildId, result.reported));
        setBuildLogs(prev => updateBuildReport(prev, buildId, result.reported));
      }

      // Show success toast
      showToast(result.reported ? 'Build reported' : 'Report removed', 'success');
    } catch (error) {
      // Rollback optimistic update on error
      setGalleryBuilds(prev => updateBuildReport(prev, buildId, wasReported));
      setBuildLogs(prev => updateBuildReport(prev, buildId, wasReported));
      
      // Handle error messages
      if (error.response?.status === 400 && error.response?.data?.message?.includes('your own build')) {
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
    }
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

  return (
    <BuildLogContext.Provider
      value={{
        buildLogs,
        galleryBuilds,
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
        toggleReport,
        updateUserProfile,
      }}
    >
      {children}
    </BuildLogContext.Provider>
  );
}

export const useBuildLogs = () => useContext(BuildLogContext);
