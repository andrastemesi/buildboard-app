import React, { createContext, useState, useContext } from 'react';
import { getMyBuilds, getGalleryBuilds, createBuild, updateBuild, deleteBuild as apiDeleteBuild } from '../api/builds';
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
      }}
    >
      {children}
    </BuildLogContext.Provider>
  );
}

export const useBuildLogs = () => useContext(BuildLogContext);
