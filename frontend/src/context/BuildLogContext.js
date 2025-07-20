import React, { createContext, useState, useContext } from 'react';
import { getMyBuilds, getGalleryBuilds, createBuild, updateBuild, deleteBuild as apiDeleteBuild } from '../api/builds';
import { voteAPI } from '../api/vote';
import { useToast } from './ToastContext';

export const BuildLogContext = createContext();

export function BuildLogProvider({ children }) {
  const [buildLogs, setBuildLogs] = useState([]);
  const [galleryBuilds, setGalleryBuilds] = useState([]);
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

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

  const fetchGalleryBuilds = async () => {
    setLoading(true);
    try {
      const response = await getGalleryBuilds();
      setGalleryBuilds(response.data);
    } catch (error) {
      showToast('Failed to fetch the gallery', 'error');
    } finally {
      setLoading(false);
    }
  };

  const addBuildLog = async (buildData) => {
    setLoading(true);
    try {
      const response = await createBuild(buildData);
      setBuildLogs((prev) => [...prev, response.data]);
      showToast('Build created successfully!', 'success');
    } catch (error) {
      showToast('Failed to create build', 'error');
    } finally {
      setLoading(false);
    }
  };

  const editBuildLog = async (id, buildData) => {
    setLoading(true);
    try {
      const response = await updateBuild(id, buildData);
      setBuildLogs((prev) =>
        prev.map((log) => (log.id === id ? response.data : log))
      );
      showToast('Build updated successfully!', 'success');
    } catch (error) {
      showToast('Failed to update build', 'error');
    } finally {
      setLoading(false);
    }
  };

  const deleteBuildLog = async (id) => {
    setLoading(true);
    try {
      await apiDeleteBuild(id);
      setBuildLogs((prev) => prev.filter((log) => log.id !== id));
      showToast('Build deleted', 'success');
    } catch (error) {
      showToast('Failed to delete build', 'error');
    } finally {
      setLoading(false);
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

  return (
    <BuildLogContext.Provider
      value={{
        buildLogs,
        galleryBuilds,
        loading,
        fetchBuildLogs,
        fetchGalleryBuilds,
        addBuildLog,
        editBuildLog,
        deleteBuildLog,
        toggleVote,
      }}
    >
      {children}
    </BuildLogContext.Provider>
  );
}

export const useBuildLogs = () => useContext(BuildLogContext);
