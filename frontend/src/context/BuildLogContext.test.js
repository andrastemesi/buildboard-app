import React from 'react';
import { render, act, fireEvent, waitFor } from '@testing-library/react-native';
import { Text, TouchableOpacity } from 'react-native';
import { BuildLogContext, BuildLogProvider } from './BuildLogContext';
import { ToastProvider } from './ToastContext';
import * as buildsApi from '../api/builds';

// Mock the builds API
jest.mock('../api/builds');

const TestComponent = () => (
  <BuildLogContext.Consumer>
    {({ buildLogs, addBuildLog, loading, fetchBuildLogs }) => (
      <>
        <Text testID="count">{buildLogs.length}</Text>
        <Text testID="loading">{loading ? 'loading' : 'not loading'}</Text>
        <TouchableOpacity
          testID="fetch-button"
          onPress={fetchBuildLogs}
        >
          <Text>Fetch</Text>
        </TouchableOpacity>
        <TouchableOpacity
          testID="add-button"
          onPress={() => addBuildLog({ title: 'Test Build' })}
        >
          <Text>Add</Text>
        </TouchableOpacity>
      </>
    )}
  </BuildLogContext.Consumer>
);

describe('BuildLogContext', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('provides empty initial data', () => {
    const { getByTestId } = render(
      <ToastProvider>
        <BuildLogProvider>
          <TestComponent />
        </BuildLogProvider>
      </ToastProvider>
    );
    expect(getByTestId('count').props.children).toBe(0);
    expect(getByTestId('loading').props.children).toBe('not loading');
  });

  it('fetches build logs from API', async () => {
    const mockBuilds = [
      { id: '1', title: 'Build 1' },
      { id: '2', title: 'Build 2' }
    ];
    buildsApi.getMyBuilds.mockResolvedValue({ data: mockBuilds });

    const { getByTestId } = render(
      <ToastProvider>
        <BuildLogProvider>
          <TestComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

    const fetchButton = getByTestId('fetch-button');
    fireEvent.press(fetchButton);

    await waitFor(() => {
      expect(getByTestId('count').props.children).toBe(2);
    });

    expect(buildsApi.getMyBuilds).toHaveBeenCalled();
  });

  it('adds a new build via API', async () => {
    const newBuild = { id: '3', title: 'Test Build' };
    buildsApi.createBuild.mockResolvedValue({ data: newBuild });

    const { getByTestId } = render(
      <ToastProvider>
        <BuildLogProvider>
          <TestComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

    const addButton = getByTestId('add-button');
    fireEvent.press(addButton);

    await waitFor(() => {
      expect(getByTestId('count').props.children).toBe(1);
    });

    expect(buildsApi.createBuild).toHaveBeenCalledWith({ title: 'Test Build' });
  });

  it('handles fetchBuildLogs error', async () => {
    buildsApi.getMyBuilds.mockRejectedValue(new Error('API Error'));

    const { getByTestId } = render(
      <ToastProvider>
        <BuildLogProvider>
          <TestComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

    const fetchButton = getByTestId('fetch-button');
    fireEvent.press(fetchButton);

    await waitFor(() => {
      expect(buildsApi.getMyBuilds).toHaveBeenCalled();
    });

    // Count should remain 0 since fetch failed
    expect(getByTestId('count').props.children).toBe(0);
  });

  it('handles addBuildLog error', async () => {
    buildsApi.createBuild.mockRejectedValue(new Error('API Error'));

    const { getByTestId } = render(
      <ToastProvider>
        <BuildLogProvider>
          <TestComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

    const addButton = getByTestId('add-button');
    fireEvent.press(addButton);

    await waitFor(() => {
      expect(buildsApi.createBuild).toHaveBeenCalled();
    });

    // Count should remain 0 since add failed
    expect(getByTestId('count').props.children).toBe(0);
  });

  it('handles fetchGalleryBuilds success and error', async () => {
    // Test success case
    const mockBuilds = [{ id: '1', title: 'Gallery Build' }];
    buildsApi.getGalleryBuilds.mockResolvedValueOnce({ data: mockBuilds });

    const TestGalleryComponent = () => (
      <BuildLogContext.Consumer>
        {({ galleryBuilds, fetchGalleryBuilds }) => (
          <>
            <Text testID="gallery-count">{galleryBuilds.length}</Text>
            <TouchableOpacity testID="fetch-gallery-button" onPress={fetchGalleryBuilds}>
              <Text>Fetch Gallery</Text>
            </TouchableOpacity>
          </>
        )}
      </BuildLogContext.Consumer>
    );

    const { getByTestId } = render(
      <ToastProvider>
        <BuildLogProvider>
          <TestGalleryComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

    const fetchButton = getByTestId('fetch-gallery-button');
    fireEvent.press(fetchButton);

    await waitFor(() => {
      expect(getByTestId('gallery-count').props.children).toBe(1);
    });

    // Test error case
    buildsApi.getGalleryBuilds.mockRejectedValueOnce(new Error('Gallery API Error'));
    fireEvent.press(fetchButton);

    await waitFor(() => {
      expect(buildsApi.getGalleryBuilds).toHaveBeenCalledTimes(2);
    });
  });

  it('handles editBuildLog success and error', async () => {
    const initialBuild = { id: '1', title: 'Original Build' };
    const updatedBuild = { id: '1', title: 'Updated Build' };

    // First add a build
    buildsApi.getMyBuilds.mockResolvedValueOnce({ data: [initialBuild] });
    buildsApi.updateBuild.mockResolvedValueOnce({ data: updatedBuild });

    const TestEditComponent = () => (
      <BuildLogContext.Consumer>
        {({ buildLogs, fetchBuildLogs, editBuildLog }) => (
          <>
            <Text testID="edit-count">{buildLogs.length}</Text>
            <Text testID="build-title">{buildLogs[0]?.title || 'No title'}</Text>
            <TouchableOpacity testID="fetch-edit-button" onPress={fetchBuildLogs}>
              <Text>Fetch</Text>
            </TouchableOpacity>
            <TouchableOpacity testID="edit-button" onPress={() => editBuildLog('1', updatedBuild)}>
              <Text>Edit</Text>
            </TouchableOpacity>
          </>
        )}
      </BuildLogContext.Consumer>
    );

    const { getByTestId } = render(
      <ToastProvider>
        <BuildLogProvider>
          <TestEditComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

    // Fetch initial builds
    fireEvent.press(getByTestId('fetch-edit-button'));
    await waitFor(() => {
      expect(getByTestId('build-title').props.children).toBe('Original Build');
    });

    // Edit the build
    fireEvent.press(getByTestId('edit-button'));
    await waitFor(() => {
      expect(getByTestId('build-title').props.children).toBe('Updated Build');
    });

    // Test error case
    buildsApi.updateBuild.mockRejectedValueOnce(new Error('Update API Error'));
    fireEvent.press(getByTestId('edit-button'));

    await waitFor(() => {
      expect(buildsApi.updateBuild).toHaveBeenCalledTimes(2);
    });
  });

  it('handles deleteBuildLog success and error', async () => {
    const initialBuilds = [
      { id: '1', title: 'Build 1' },
      { id: '2', title: 'Build 2' }
    ];

    buildsApi.getMyBuilds.mockResolvedValueOnce({ data: initialBuilds });
    buildsApi.deleteBuild.mockResolvedValueOnce();

    const TestDeleteComponent = () => (
      <BuildLogContext.Consumer>
        {({ buildLogs, fetchBuildLogs, deleteBuildLog }) => (
          <>
            <Text testID="delete-count">{buildLogs.length}</Text>
            <TouchableOpacity testID="fetch-delete-button" onPress={fetchBuildLogs}>
              <Text>Fetch</Text>
            </TouchableOpacity>
            <TouchableOpacity testID="delete-button" onPress={() => deleteBuildLog('1')}>
              <Text>Delete</Text>
            </TouchableOpacity>
          </>
        )}
      </BuildLogContext.Consumer>
    );

    const { getByTestId } = render(
      <ToastProvider>
        <BuildLogProvider>
          <TestDeleteComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

    // Fetch initial builds
    fireEvent.press(getByTestId('fetch-delete-button'));
    await waitFor(() => {
      expect(getByTestId('delete-count').props.children).toBe(2);
    });

    // Delete a build
    fireEvent.press(getByTestId('delete-button'));
    await waitFor(() => {
      expect(getByTestId('delete-count').props.children).toBe(1);
    });

    // Test error case
    buildsApi.deleteBuild.mockRejectedValueOnce(new Error('Delete API Error'));
    fireEvent.press(getByTestId('delete-button'));

    await waitFor(() => {
      expect(buildsApi.deleteBuild).toHaveBeenCalledTimes(2);
    });
  });
}); 