import React from 'react';
import { render, act, fireEvent, waitFor } from '@testing-library/react-native';
import { Text, TouchableOpacity } from 'react-native';
import { BuildLogContext, BuildLogProvider } from './BuildLogContext';
import { ToastProvider } from './ToastContext';
import * as buildsApi from '../api/builds';
import * as voteApi from '../api/vote';

// Mock the builds API
jest.mock('../api/builds');

// Mock the vote API
jest.mock('../api/vote');

// Mock the AuthContext
jest.mock('./AuthContext', () => ({
  registerProfileUpdateCallback: jest.fn(() => jest.fn()), // Return unregister function
}));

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
          onPress={() => addBuildLog({ name: 'Test Build' })}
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
      { id: '1', name: 'Build 1' },
      { id: '2', name: 'Build 2' }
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
    const newBuild = { id: '3', name: 'Test Build' };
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

    expect(buildsApi.createBuild).toHaveBeenCalledWith({ name: 'Test Build' });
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
    const mockBuilds = [{ id: '1', name: 'Gallery Build' }];
    const mockPagination = { hasNextPage: false, totalCount: 1, cursor: null };
    buildsApi.getGalleryBuilds.mockResolvedValueOnce({ 
      data: { builds: mockBuilds, pagination: mockPagination }
    });

    const TestGalleryComponent = () => (
      <BuildLogContext.Consumer>
        {({ galleryBuilds, fetchGalleryBuilds }) => (
          <>
            <Text testID="gallery-count">{galleryBuilds.length}</Text>
            <TouchableOpacity testID="fetch-gallery-button" onPress={() => fetchGalleryBuilds('newest')}>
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

    expect(buildsApi.getGalleryBuilds).toHaveBeenCalledWith('newest', 10, null);

    // Test error case
    buildsApi.getGalleryBuilds.mockRejectedValueOnce(new Error('Gallery API Error'));
    fireEvent.press(fetchButton);

    await waitFor(() => {
      expect(buildsApi.getGalleryBuilds).toHaveBeenCalledTimes(2);
    });
  });

  it('handles editBuildLog success and error', async () => {
    const initialBuild = { id: '1', name: 'Original Build' };
    const updatedBuild = { id: '1', name: 'Updated Build' };

    // First add a build
    buildsApi.getMyBuilds.mockResolvedValueOnce({ data: [initialBuild] });
    buildsApi.updateBuild.mockResolvedValueOnce({ data: updatedBuild });

    const TestEditComponent = () => (
      <BuildLogContext.Consumer>
        {({ buildLogs, fetchBuildLogs, editBuildLog }) => (
          <>
            <Text testID="edit-count">{buildLogs.length}</Text>
            <Text testID="build-name">{buildLogs[0]?.name || 'No name'}</Text>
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
      expect(getByTestId('build-name').props.children).toBe('Original Build');
    });

    // Edit the build
    fireEvent.press(getByTestId('edit-button'));
    await waitFor(() => {
      expect(getByTestId('build-name').props.children).toBe('Updated Build');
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
      { id: '1', name: 'Build 1' },
      { id: '2', name: 'Build 2' }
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

  it('handles toggleVote success with optimistic updates', async () => {
    const mockBuild = { 
      id: '1', 
      name: 'Test Build', 
      voteCount: 5, 
      isVotedByUser: false 
    };
    
    const mockPagination = { hasNextPage: false, totalCount: 1, cursor: null };
    buildsApi.getGalleryBuilds.mockResolvedValueOnce({ 
      data: { builds: [mockBuild], pagination: mockPagination }
    });
    voteApi.voteAPI.toggleVote.mockResolvedValueOnce({ voted: true });

    const TestVoteComponent = () => (
      <BuildLogContext.Consumer>
        {({ galleryBuilds, fetchGalleryBuilds, toggleVote }) => (
          <>
            <Text testID="vote-count">{galleryBuilds[0]?.voteCount || 0}</Text>
            <Text testID="vote-status">{galleryBuilds[0]?.isVotedByUser ? 'voted' : 'not-voted'}</Text>
            <TouchableOpacity testID="fetch-gallery-button" onPress={() => fetchGalleryBuilds('newest')}>
              <Text>Fetch Gallery</Text>
            </TouchableOpacity>
            <TouchableOpacity testID="vote-button" onPress={() => toggleVote('1')}>
              <Text>Vote</Text>
            </TouchableOpacity>
          </>
        )}
      </BuildLogContext.Consumer>
    );

    const { getByTestId } = render(
      <ToastProvider>
        <BuildLogProvider>
          <TestVoteComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

    // Fetch gallery first
    fireEvent.press(getByTestId('fetch-gallery-button'));
    await waitFor(() => {
      expect(getByTestId('vote-count').props.children).toBe(5);
      expect(getByTestId('vote-status').props.children).toBe('not-voted');
    });

    // Toggle vote - should optimistically update
    fireEvent.press(getByTestId('vote-button'));
    
    // Should immediately show optimistic update
    expect(getByTestId('vote-count').props.children).toBe(6);
    expect(getByTestId('vote-status').props.children).toBe('voted');

    await waitFor(() => {
      expect(voteApi.voteAPI.toggleVote).toHaveBeenCalledWith('1');
    });
  });

  it('handles toggleVote error with rollback', async () => {
    const mockBuild = { 
      id: '1', 
      name: 'Test Build', 
      voteCount: 5, 
      isVotedByUser: false 
    };
    
    const mockPagination = { hasNextPage: false, totalCount: 1, cursor: null };
    buildsApi.getGalleryBuilds.mockResolvedValueOnce({ 
      data: { builds: [mockBuild], pagination: mockPagination }
    });
    voteApi.voteAPI.toggleVote.mockRejectedValueOnce(new Error('Vote failed'));

    const TestVoteComponent = () => (
      <BuildLogContext.Consumer>
        {({ galleryBuilds, fetchGalleryBuilds, toggleVote }) => (
          <>
            <Text testID="vote-count">{galleryBuilds[0]?.voteCount || 0}</Text>
            <Text testID="vote-status">{galleryBuilds[0]?.isVotedByUser ? 'voted' : 'not-voted'}</Text>
            <TouchableOpacity testID="fetch-gallery-button" onPress={() => fetchGalleryBuilds('newest')}>
              <Text>Fetch Gallery</Text>
            </TouchableOpacity>
            <TouchableOpacity testID="vote-button" onPress={() => toggleVote('1')}>
              <Text>Vote</Text>
            </TouchableOpacity>
          </>
        )}
      </BuildLogContext.Consumer>
    );

    const { getByTestId } = render(
      <ToastProvider>
        <BuildLogProvider>
          <TestVoteComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

    // Fetch gallery first
    fireEvent.press(getByTestId('fetch-gallery-button'));
    await waitFor(() => {
      expect(getByTestId('vote-count').props.children).toBe(5);
    });

    // Toggle vote - should rollback on error
    fireEvent.press(getByTestId('vote-button'));
    
    await waitFor(() => {
      expect(voteApi.voteAPI.toggleVote).toHaveBeenCalledWith('1');
      // Should rollback to original state
      expect(getByTestId('vote-count').props.children).toBe(5);
      expect(getByTestId('vote-status').props.children).toBe('not-voted');
    });
  });

  it('handles updateUserProfile correctly', async () => {
    const mockBuild = { 
      id: '1', 
      name: 'Test Build',
      user: { id: 123, username: 'olduser', profilePicture: null },
      userId: 123
    };
    
    const mockPagination = { hasNextPage: false, totalCount: 1, cursor: null };
    buildsApi.getGalleryBuilds.mockResolvedValueOnce({ 
      data: { builds: [mockBuild], pagination: mockPagination }
    });
    buildsApi.getMyBuilds.mockResolvedValueOnce({ data: [mockBuild] });

    const TestProfileUpdateComponent = () => (
      <BuildLogContext.Consumer>
        {({ galleryBuilds, buildLogs, fetchGalleryBuilds, fetchBuildLogs, updateUserProfile }) => (
          <>
            <Text testID="gallery-username">{galleryBuilds[0]?.user?.username || 'no-user'}</Text>
            <Text testID="logs-username">{buildLogs[0]?.user?.username || 'no-user'}</Text>
            <TouchableOpacity testID="fetch-gallery-button" onPress={() => fetchGalleryBuilds('newest')}>
              <Text>Fetch Gallery</Text>
            </TouchableOpacity>
            <TouchableOpacity testID="fetch-logs-button" onPress={fetchBuildLogs}>
              <Text>Fetch Logs</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              testID="update-profile-button" 
              onPress={() => updateUserProfile(123, { username: 'newuser', profilePicture: 'new.jpg' })}
            >
              <Text>Update Profile</Text>
            </TouchableOpacity>
          </>
        )}
      </BuildLogContext.Consumer>
    );

    const { getByTestId } = render(
      <ToastProvider>
        <BuildLogProvider>
          <TestProfileUpdateComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

    // Fetch data first
    fireEvent.press(getByTestId('fetch-gallery-button'));
    fireEvent.press(getByTestId('fetch-logs-button'));

    await waitFor(() => {
      expect(getByTestId('gallery-username').props.children).toBe('olduser');
      expect(getByTestId('logs-username').props.children).toBe('olduser');
    });

    // Update profile
    act(() => {
      fireEvent.press(getByTestId('update-profile-button'));
    });

    // Should update both gallery and logs
    await waitFor(() => {
      expect(getByTestId('gallery-username').props.children).toBe('newuser');
      expect(getByTestId('logs-username').props.children).toBe('newuser');
    });
  });

  it('handles loadMore functionality with cursor pagination', async () => {
    const firstPageBuilds = [{ id: '1', name: 'Build 1' }];
    const secondPageBuilds = [{ id: '2', name: 'Build 2' }];
    
    const firstPagination = { hasNextPage: true, totalCount: 2, cursor: 'cursor1' };
    const secondPagination = { hasNextPage: false, totalCount: 2, cursor: null };
    
    buildsApi.getGalleryBuilds
      .mockResolvedValueOnce({ data: { builds: firstPageBuilds, pagination: firstPagination } })
      .mockResolvedValueOnce({ data: { builds: secondPageBuilds, pagination: secondPagination } });

    const TestLoadMoreComponent = () => (
      <BuildLogContext.Consumer>
        {({ galleryBuilds, galleryPagination, fetchGalleryBuilds, loadingMore }) => (
          <>
            <Text testID="gallery-count">{galleryBuilds.length}</Text>
            <Text testID="has-next">{galleryPagination.hasNextPage ? 'has-next' : 'no-next'}</Text>
            <Text testID="loading-more">{loadingMore ? 'loading-more' : 'not-loading-more'}</Text>
            <TouchableOpacity testID="fetch-gallery-button" onPress={() => fetchGalleryBuilds('newest')}>
              <Text>Fetch Gallery</Text>
            </TouchableOpacity>
            <TouchableOpacity testID="load-more-button" onPress={() => fetchGalleryBuilds('newest', false, true)}>
              <Text>Load More</Text>
            </TouchableOpacity>
          </>
        )}
      </BuildLogContext.Consumer>
    );

    const { getByTestId } = render(
      <ToastProvider>
        <BuildLogProvider>
          <TestLoadMoreComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

    // Fetch first page
    fireEvent.press(getByTestId('fetch-gallery-button'));
    await waitFor(() => {
      expect(getByTestId('gallery-count').props.children).toBe(1);
      expect(getByTestId('has-next').props.children).toBe('has-next');
    });

    expect(buildsApi.getGalleryBuilds).toHaveBeenCalledWith('newest', 10, null);

    // Load more
    fireEvent.press(getByTestId('load-more-button'));
    await waitFor(() => {
      expect(getByTestId('gallery-count').props.children).toBe(2);
      expect(getByTestId('has-next').props.children).toBe('no-next');
    });

    expect(buildsApi.getGalleryBuilds).toHaveBeenCalledWith('newest', 10, 'cursor1');
  });

  it('handles refresh functionality', async () => {
    const initialBuilds = [{ id: '1', name: 'Build 1' }];
    const refreshedBuilds = [{ id: '2', name: 'Build 2' }];
    
    const pagination = { hasNextPage: false, totalCount: 1, cursor: null };
    
    buildsApi.getGalleryBuilds
      .mockResolvedValueOnce({ data: { builds: initialBuilds, pagination } })
      .mockResolvedValueOnce({ data: { builds: refreshedBuilds, pagination } });

    const TestRefreshComponent = () => (
      <BuildLogContext.Consumer>
        {({ galleryBuilds, fetchGalleryBuilds, refreshing }) => (
          <>
            <Text testID="gallery-count">{galleryBuilds.length}</Text>
            <Text testID="first-build-name">{galleryBuilds[0]?.name || 'no-build'}</Text>
            <Text testID="refreshing">{refreshing ? 'refreshing' : 'not-refreshing'}</Text>
            <TouchableOpacity testID="fetch-gallery-button" onPress={() => fetchGalleryBuilds('newest')}>
              <Text>Fetch Gallery</Text>
            </TouchableOpacity>
            <TouchableOpacity testID="refresh-button" onPress={() => fetchGalleryBuilds('newest', true)}>
              <Text>Refresh</Text>
            </TouchableOpacity>
          </>
        )}
      </BuildLogContext.Consumer>
    );

    const { getByTestId } = render(
      <ToastProvider>
        <BuildLogProvider>
          <TestRefreshComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

    // Initial fetch
    fireEvent.press(getByTestId('fetch-gallery-button'));
    await waitFor(() => {
      expect(getByTestId('first-build-name').props.children).toBe('Build 1');
    });

    // Refresh
    fireEvent.press(getByTestId('refresh-button'));
    await waitFor(() => {
      expect(getByTestId('first-build-name').props.children).toBe('Build 2');
    });

    expect(buildsApi.getGalleryBuilds).toHaveBeenCalledTimes(2);
    expect(buildsApi.getGalleryBuilds).toHaveBeenLastCalledWith('newest', 10, null);
  });

  it('handles memory management by limiting builds to 100 items', async () => {
    // Create 101 builds to trigger memory management
    const firstPageBuilds = Array.from({ length: 50 }, (_, i) => ({ id: `${i + 1}`, name: `Build ${i + 1}` }));
    const secondPageBuilds = Array.from({ length: 51 }, (_, i) => ({ id: `${i + 51}`, name: `Build ${i + 51}` }));
    
    const firstPagination = { hasNextPage: true, totalCount: 101, cursor: 'cursor1' };
    const secondPagination = { hasNextPage: false, totalCount: 101, cursor: null };
    
    buildsApi.getGalleryBuilds
      .mockResolvedValueOnce({ data: { builds: firstPageBuilds, pagination: firstPagination } })
      .mockResolvedValueOnce({ data: { builds: secondPageBuilds, pagination: secondPagination } });

    const TestMemoryComponent = () => (
      <BuildLogContext.Consumer>
        {({ galleryBuilds, fetchGalleryBuilds }) => (
          <>
            <Text testID="gallery-count">{galleryBuilds.length}</Text>
            <Text testID="first-build-id">{galleryBuilds[0]?.id || 'no-build'}</Text>
            <TouchableOpacity testID="fetch-gallery-button" onPress={() => fetchGalleryBuilds('newest')}>
              <Text>Fetch Gallery</Text>
            </TouchableOpacity>
            <TouchableOpacity testID="load-more-button" onPress={() => fetchGalleryBuilds('newest', false, true)}>
              <Text>Load More</Text>
            </TouchableOpacity>
          </>
        )}
      </BuildLogContext.Consumer>
    );

    const { getByTestId } = render(
      <ToastProvider>
        <BuildLogProvider>
          <TestMemoryComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

    // Fetch first 50 builds
    fireEvent.press(getByTestId('fetch-gallery-button'));
    await waitFor(() => {
      expect(getByTestId('gallery-count').props.children).toBe(50);
      expect(getByTestId('first-build-id').props.children).toBe('1');
    });

    // Load more - this should trigger memory management and slice to last 100
    fireEvent.press(getByTestId('load-more-button'));
    await waitFor(() => {
      expect(getByTestId('gallery-count').props.children).toBe(100); // Should be limited to 100
      expect(getByTestId('first-build-id').props.children).toBe('2'); // First build should be sliced off
    });
  });

  // Shoul not be able to vote on your own builds
  it('finds build from buildLogs when not in gallery for voting', async () => {
    const mockBuildInLogs = { 
      id: 1, // Use number ID to match the actual implementation
      name: 'Test Build', 
      voteCount: 3, 
      isVotedByUser: false 
    };
    
    buildsApi.getMyBuilds.mockResolvedValueOnce({ data: [mockBuildInLogs] });
    voteApi.voteAPI.toggleVote.mockResolvedValueOnce({ voted: true });

    const TestVoteFromLogsComponent = () => (
      <BuildLogContext.Consumer>
        {({ buildLogs, galleryBuilds, fetchBuildLogs, toggleVote }) => (
          <>
            <Text testID="logs-vote-count">{buildLogs[0]?.voteCount || 0}</Text>
            <Text testID="logs-vote-status">{buildLogs[0]?.isVotedByUser ? 'voted' : 'not-voted'}</Text>
            <Text testID="gallery-count">{galleryBuilds.length}</Text>
            <Text testID="logs-count">{buildLogs.length}</Text>
            <TouchableOpacity testID="fetch-logs-button" onPress={fetchBuildLogs}>
              <Text>Fetch Logs</Text>
            </TouchableOpacity>
            <TouchableOpacity testID="vote-button" onPress={() => toggleVote(1)}>
              <Text>Vote</Text>
            </TouchableOpacity>
          </>
        )}
      </BuildLogContext.Consumer>
    );

    const { getByTestId } = render(
      <ToastProvider>
        <BuildLogProvider>
          <TestVoteFromLogsComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

    // Ensure gallery is empty and build logs have the build
    await waitFor(() => {
      expect(getByTestId('gallery-count').props.children).toBe(0); // Gallery should be empty
    });

    // Fetch build logs (not gallery)
    fireEvent.press(getByTestId('fetch-logs-button'));
    await waitFor(() => {
      expect(getByTestId('logs-count').props.children).toBe(1);
      expect(getByTestId('logs-vote-count').props.children).toBe(3);
      expect(getByTestId('logs-vote-status').props.children).toBe('not-voted');
    });

    // Toggle vote - should find build from buildLogs since it's not in galleryBuilds
    fireEvent.press(getByTestId('vote-button'));
    
    // Should optimistically update buildLogs
    expect(getByTestId('logs-vote-count').props.children).toBe(4);
    expect(getByTestId('logs-vote-status').props.children).toBe('voted');

    await waitFor(() => {
      expect(voteApi.voteAPI.toggleVote).toHaveBeenCalledWith(1);
    });
  });

  it('corrects vote state when API response differs from optimistic update', async () => {
    const mockBuild = { 
      id: '1', 
      name: 'Test Build', 
      voteCount: 5, 
      isVotedByUser: false 
    };
    
    const mockPagination = { hasNextPage: false, totalCount: 1, cursor: null };
    buildsApi.getGalleryBuilds.mockResolvedValueOnce({ 
      data: { builds: [mockBuild], pagination: mockPagination }
    });
    // API returns different state than expected (voted: false instead of true)
    voteApi.voteAPI.toggleVote.mockResolvedValueOnce({ voted: false });

    const TestVoteCorrectComponent = () => (
      <BuildLogContext.Consumer>
        {({ galleryBuilds, fetchGalleryBuilds, toggleVote }) => (
          <>
            <Text testID="vote-count">{galleryBuilds[0]?.voteCount || 0}</Text>
            <Text testID="vote-status">{galleryBuilds[0]?.isVotedByUser ? 'voted' : 'not-voted'}</Text>
            <TouchableOpacity testID="fetch-gallery-button" onPress={() => fetchGalleryBuilds('newest')}>
              <Text>Fetch Gallery</Text>
            </TouchableOpacity>
            <TouchableOpacity testID="vote-button" onPress={() => toggleVote('1')}>
              <Text>Vote</Text>
            </TouchableOpacity>
          </>
        )}
      </BuildLogContext.Consumer>
    );

    const { getByTestId } = render(
      <ToastProvider>
        <BuildLogProvider>
          <TestVoteCorrectComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

    // Fetch gallery first
    fireEvent.press(getByTestId('fetch-gallery-button'));
    await waitFor(() => {
      expect(getByTestId('vote-count').props.children).toBe(5);
      expect(getByTestId('vote-status').props.children).toBe('not-voted');
    });

    // Toggle vote - optimistically expects to add vote
    fireEvent.press(getByTestId('vote-button'));
    
    // Should initially show optimistic update (vote added)
    expect(getByTestId('vote-count').props.children).toBe(6);
    expect(getByTestId('vote-status').props.children).toBe('voted');

    // Wait for API response and correction
    await waitFor(() => {
      expect(voteApi.voteAPI.toggleVote).toHaveBeenCalledWith('1');
      // Should be corrected to match API response (voted: false)
      expect(getByTestId('vote-count').props.children).toBe(5);
      expect(getByTestId('vote-status').props.children).toBe('not-voted');
    });
  });

  it('specifically tests buildLogs.find fallback when build not in gallery', async () => {
    // Set up a scenario where gallery has one build but we're voting on a different build in logs
    const galleryBuild = { id: 999, name: 'Gallery Build', voteCount: 1, isVotedByUser: false };
    const logsBuild = { id: 1, name: 'Logs Build', voteCount: 3, isVotedByUser: false };
    
    const mockPagination = { hasNextPage: false, totalCount: 1, cursor: null };
    buildsApi.getGalleryBuilds.mockResolvedValueOnce({ 
      data: { builds: [galleryBuild], pagination: mockPagination }
    });
    buildsApi.getMyBuilds.mockResolvedValueOnce({ data: [logsBuild] });
    voteApi.voteAPI.toggleVote.mockResolvedValueOnce({ voted: true });

    const TestFallbackComponent = () => (
      <BuildLogContext.Consumer>
        {({ galleryBuilds, buildLogs, fetchGalleryBuilds, fetchBuildLogs, toggleVote }) => (
          <>
            <Text testID="gallery-has-build">{galleryBuilds.some(b => b.id === 1) ? 'yes' : 'no'}</Text>
            <Text testID="logs-has-build">{buildLogs.some(b => b.id === 1) ? 'yes' : 'no'}</Text>
            <Text testID="logs-vote-count">{buildLogs.find(b => b.id === 1)?.voteCount || 0}</Text>
            <TouchableOpacity testID="fetch-gallery-button" onPress={() => fetchGalleryBuilds('newest')}>
              <Text>Fetch Gallery</Text>
            </TouchableOpacity>
            <TouchableOpacity testID="fetch-logs-button" onPress={fetchBuildLogs}>
              <Text>Fetch Logs</Text>
            </TouchableOpacity>
            <TouchableOpacity testID="vote-button" onPress={() => toggleVote(1)}>
              <Text>Vote on Build 1</Text>
            </TouchableOpacity>
          </>
        )}
      </BuildLogContext.Consumer>
    );

    const { getByTestId } = render(
      <ToastProvider>
        <BuildLogProvider>
          <TestFallbackComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

    // Fetch both gallery and logs
    fireEvent.press(getByTestId('fetch-gallery-button'));
    fireEvent.press(getByTestId('fetch-logs-button'));
    
    await waitFor(() => {
      expect(getByTestId('gallery-has-build').props.children).toBe('no'); // Build ID 1 not in gallery
      expect(getByTestId('logs-has-build').props.children).toBe('yes'); // Build ID 1 in logs
      expect(getByTestId('logs-vote-count').props.children).toBe(3);
    });

    // Vote on build 1 - this should trigger the buildLogs.find fallback since build 1 is not in gallery
    fireEvent.press(getByTestId('vote-button'));
    
    await waitFor(() => {
      expect(voteApi.voteAPI.toggleVote).toHaveBeenCalledWith(1);
      // Verify the vote count was updated in logs
      expect(getByTestId('logs-vote-count').props.children).toBe(4);
    });
  });

  it('handles vote count going below zero with Math.max protection', async () => {
    const mockBuild = { 
      id: '1', 
      name: 'Test Build', 
      voteCount: 0, // Starting with 0 votes
      isVotedByUser: true // User has voted, so removing vote should protect against negative
    };
    
    const mockPagination = { hasNextPage: false, totalCount: 1, cursor: null };
    buildsApi.getGalleryBuilds.mockResolvedValueOnce({ 
      data: { builds: [mockBuild], pagination: mockPagination }
    });
    voteApi.voteAPI.toggleVote.mockResolvedValueOnce({ voted: false });

    const TestMathMaxComponent = () => (
      <BuildLogContext.Consumer>
        {({ galleryBuilds, fetchGalleryBuilds, toggleVote }) => (
          <>
            <Text testID="vote-count">{galleryBuilds[0]?.voteCount || 0}</Text>
            <Text testID="vote-status">{galleryBuilds[0]?.isVotedByUser ? 'voted' : 'not-voted'}</Text>
            <TouchableOpacity testID="fetch-gallery-button" onPress={() => fetchGalleryBuilds('newest')}>
              <Text>Fetch Gallery</Text>
            </TouchableOpacity>
            <TouchableOpacity testID="vote-button" onPress={() => toggleVote('1')}>
              <Text>Remove Vote</Text>
            </TouchableOpacity>
          </>
        )}
      </BuildLogContext.Consumer>
    );

    const { getByTestId } = render(
      <ToastProvider>
        <BuildLogProvider>
          <TestMathMaxComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

    // Fetch gallery first
    fireEvent.press(getByTestId('fetch-gallery-button'));
    await waitFor(() => {
      expect(getByTestId('vote-count').props.children).toBe(0);
      expect(getByTestId('vote-status').props.children).toBe('voted');
    });

    // Remove vote - should use Math.max to prevent negative count
    fireEvent.press(getByTestId('vote-button'));
    
    // Should stay at 0, not go negative
    expect(getByTestId('vote-count').props.children).toBe(0);
    expect(getByTestId('vote-status').props.children).toBe('not-voted');

    await waitFor(() => {
      expect(voteApi.voteAPI.toggleVote).toHaveBeenCalledWith('1');
    });
  });

  it('handles editBuildLog when build is not in gallery', async () => {
    const initialBuild = { id: '1', name: 'Original Build' };
    const updatedBuild = { id: '1', name: 'Updated Build' };
    const unrelatedBuild = { id: '2', name: 'Unrelated Build' };

    // Set up gallery with different build
    const mockPagination = { hasNextPage: false, totalCount: 1, cursor: null };
    buildsApi.getGalleryBuilds.mockResolvedValueOnce({ 
      data: { builds: [unrelatedBuild], pagination: mockPagination }
    });
    
    buildsApi.getMyBuilds.mockResolvedValueOnce({ data: [initialBuild] });
    buildsApi.updateBuild.mockResolvedValueOnce({ data: updatedBuild });

    const TestEditNotInGalleryComponent = () => (
      <BuildLogContext.Consumer>
        {({ buildLogs, galleryBuilds, fetchBuildLogs, fetchGalleryBuilds, editBuildLog }) => (
          <>
            <Text testID="logs-build-name">{buildLogs.find(b => b.id === '1')?.name || 'No name'}</Text>
            <Text testID="gallery-has-build">{galleryBuilds.some(b => b.id === '1') ? 'yes' : 'no'}</Text>
            <TouchableOpacity testID="fetch-logs-button" onPress={fetchBuildLogs}>
              <Text>Fetch Logs</Text>
            </TouchableOpacity>
            <TouchableOpacity testID="fetch-gallery-button" onPress={() => fetchGalleryBuilds('newest')}>
              <Text>Fetch Gallery</Text>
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
          <TestEditNotInGalleryComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

    // Fetch both, ensuring build 1 is only in logs, not gallery
    fireEvent.press(getByTestId('fetch-logs-button'));
    fireEvent.press(getByTestId('fetch-gallery-button'));
    
    await waitFor(() => {
      expect(getByTestId('logs-build-name').props.children).toBe('Original Build');
      expect(getByTestId('gallery-has-build').props.children).toBe('no');
    });

    // Edit the build - should update logs but not affect gallery
    fireEvent.press(getByTestId('edit-button'));
    await waitFor(() => {
      expect(getByTestId('logs-build-name').props.children).toBe('Updated Build');
    });
  });

  it('handles updateUserProfile when build user has no user object', async () => {
    const mockBuild = { 
      id: '1', 
      name: 'Test Build',
      userId: 123,
      user: null // No user object
    };
    
    buildsApi.getMyBuilds.mockResolvedValueOnce({ data: [mockBuild] });

    const TestNoUserObjectComponent = () => (
      <BuildLogContext.Consumer>
        {({ buildLogs, fetchBuildLogs, updateUserProfile }) => (
          <>
            <Text testID="logs-count">{buildLogs.length}</Text>
            <Text testID="has-user">{buildLogs[0]?.user ? 'yes' : 'no'}</Text>
            <TouchableOpacity testID="fetch-logs-button" onPress={fetchBuildLogs}>
              <Text>Fetch Logs</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              testID="update-profile-button" 
              onPress={() => updateUserProfile(123, { username: 'newuser' })}
            >
              <Text>Update Profile</Text>
            </TouchableOpacity>
          </>
        )}
      </BuildLogContext.Consumer>
    );

    const { getByTestId } = render(
      <ToastProvider>
        <BuildLogProvider>
          <TestNoUserObjectComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

    // Fetch logs
    fireEvent.press(getByTestId('fetch-logs-button'));
    await waitFor(() => {
      expect(getByTestId('logs-count').props.children).toBe(1);
      expect(getByTestId('has-user').props.children).toBe('no');
    });

    // Update profile - should handle null user gracefully
    act(() => {
      fireEvent.press(getByTestId('update-profile-button'));
    });

    // Should still have no user object
    expect(getByTestId('has-user').props.children).toBe('no');
  });

  it('updateUserProfile does not update builds from others', async () => {
    const mockBuild = { 
      id: '1', 
      name: 'Test Build',
      user: { id: 456, username: 'otheruser' },
      userId: 456
    };
    
    const mockPagination = { hasNextPage: false, totalCount: 1, cursor: null };
    buildsApi.getGalleryBuilds.mockResolvedValueOnce({ 
      data: { builds: [mockBuild], pagination: mockPagination }
    });
    buildsApi.getMyBuilds.mockResolvedValueOnce({ data: [mockBuild] });

    const TestNoMatchComponent = () => (
      <BuildLogContext.Consumer>
        {({ galleryBuilds, buildLogs, fetchGalleryBuilds, fetchBuildLogs, updateUserProfile }) => (
          <>
            <Text testID="gallery-username">{galleryBuilds[0]?.user?.username || 'no-user'}</Text>
            <Text testID="logs-username">{buildLogs[0]?.user?.username || 'no-user'}</Text>
            <TouchableOpacity testID="fetch-gallery-button" onPress={() => fetchGalleryBuilds('newest')}>
              <Text>Fetch Gallery</Text>
            </TouchableOpacity>
            <TouchableOpacity testID="fetch-logs-button" onPress={fetchBuildLogs}>
              <Text>Fetch Logs</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              testID="update-profile-button" 
              onPress={() => updateUserProfile(123, { username: 'newuser' })} // Different user ID
            >
              <Text>Update Profile</Text>
            </TouchableOpacity>
          </>
        )}
      </BuildLogContext.Consumer>
    );

    const { getByTestId } = render(
      <ToastProvider>
        <BuildLogProvider>
          <TestNoMatchComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

    // Fetch data
    fireEvent.press(getByTestId('fetch-gallery-button'));
    fireEvent.press(getByTestId('fetch-logs-button'));

    await waitFor(() => {
      expect(getByTestId('gallery-username').props.children).toBe('otheruser');
      expect(getByTestId('logs-username').props.children).toBe('otheruser');
    });

    // Update profile for different user - should not change anything
    act(() => {
      fireEvent.press(getByTestId('update-profile-button'));
    });

    // Should remain unchanged since user IDs don't match
    expect(getByTestId('gallery-username').props.children).toBe('otheruser');
    expect(getByTestId('logs-username').props.children).toBe('otheruser');
  });

  it('handles fetchGalleryBuilds with isRefresh=false explicitly', async () => {
    const mockBuilds = [{ id: '1', name: 'Gallery Build' }];
    const mockPagination = { hasNextPage: false, totalCount: 1, cursor: null };
    buildsApi.getGalleryBuilds.mockResolvedValueOnce({ 
      data: { builds: mockBuilds, pagination: mockPagination }
    });

    const TestNotRefreshComponent = () => (
      <BuildLogContext.Consumer>
        {({ galleryBuilds, fetchGalleryBuilds, refreshing, loading }) => (
          <>
            <Text testID="gallery-count">{galleryBuilds.length}</Text>
            <Text testID="refreshing">{refreshing ? 'refreshing' : 'not-refreshing'}</Text>
            <Text testID="loading">{loading ? 'loading' : 'not-loading'}</Text>
            <TouchableOpacity 
              testID="fetch-not-refresh-button" 
              onPress={() => fetchGalleryBuilds('newest', false, false)} // Explicitly false for isRefresh
            >
              <Text>Fetch Not Refresh</Text>
            </TouchableOpacity>
          </>
        )}
      </BuildLogContext.Consumer>
    );

    const { getByTestId } = render(
      <ToastProvider>
        <BuildLogProvider>
          <TestNotRefreshComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

    // Should not be refreshing, should be loading
    fireEvent.press(getByTestId('fetch-not-refresh-button'));
    
    await waitFor(() => {
      expect(getByTestId('gallery-count').props.children).toBe(1);
      expect(getByTestId('refreshing').props.children).toBe('not-refreshing');
    });

    expect(buildsApi.getGalleryBuilds).toHaveBeenCalledWith('newest', 10, null);
  });

  it('handles editBuildLog when build exists in both logs and gallery', async () => {
    const initialBuild = { id: '1', name: 'Original Build' };
    const updatedBuild = { id: '1', name: 'Updated Build' };

    // Set up both gallery and logs to have the same build
    const mockPagination = { hasNextPage: false, totalCount: 1, cursor: null };
    buildsApi.getGalleryBuilds.mockResolvedValueOnce({ 
      data: { builds: [initialBuild], pagination: mockPagination }
    });
    buildsApi.getMyBuilds.mockResolvedValueOnce({ data: [initialBuild] });
    buildsApi.updateBuild.mockResolvedValueOnce({ data: updatedBuild });

    const TestEditBothComponent = () => (
      <BuildLogContext.Consumer>
        {({ buildLogs, galleryBuilds, fetchBuildLogs, fetchGalleryBuilds, editBuildLog }) => (
          <>
            <Text testID="logs-build-name">{buildLogs.find(b => b.id === '1')?.name || 'No name'}</Text>
            <Text testID="gallery-build-name">{galleryBuilds.find(b => b.id === '1')?.name || 'No name'}</Text>
            <TouchableOpacity testID="fetch-logs-button" onPress={fetchBuildLogs}>
              <Text>Fetch Logs</Text>
            </TouchableOpacity>
            <TouchableOpacity testID="fetch-gallery-button" onPress={() => fetchGalleryBuilds('newest')}>
              <Text>Fetch Gallery</Text>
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
          <TestEditBothComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

    // Fetch both to ensure build exists in both places
    fireEvent.press(getByTestId('fetch-logs-button'));
    fireEvent.press(getByTestId('fetch-gallery-button'));
    
    await waitFor(() => {
      expect(getByTestId('logs-build-name').props.children).toBe('Original Build');
      expect(getByTestId('gallery-build-name').props.children).toBe('Original Build');
    });

    // Edit the build - should update both logs AND gallery
    fireEvent.press(getByTestId('edit-button'));
    await waitFor(() => {
      expect(getByTestId('logs-build-name').props.children).toBe('Updated Build');
      expect(getByTestId('gallery-build-name').props.children).toBe('Updated Build');
    });
  });

  it('handles vote removal with Math.max when vote count is already 0', async () => {
    const mockBuild = { 
      id: '1', 
      name: 'Test Build', 
      voteCount: 1, // Start with 1 vote
      isVotedByUser: true 
    };
    
    const mockPagination = { hasNextPage: false, totalCount: 1, cursor: null };
    buildsApi.getGalleryBuilds.mockResolvedValueOnce({ 
      data: { builds: [mockBuild], pagination: mockPagination }
    });
    voteApi.voteAPI.toggleVote.mockResolvedValueOnce({ voted: false });

    const TestVoteRemovalComponent = () => (
      <BuildLogContext.Consumer>
        {({ galleryBuilds, fetchGalleryBuilds, toggleVote }) => (
          <>
            <Text testID="vote-count">{galleryBuilds[0]?.voteCount || 0}</Text>
            <Text testID="vote-status">{galleryBuilds[0]?.isVotedByUser ? 'voted' : 'not-voted'}</Text>
            <TouchableOpacity testID="fetch-gallery-button" onPress={() => fetchGalleryBuilds('newest')}>
              <Text>Fetch Gallery</Text>
            </TouchableOpacity>
            <TouchableOpacity testID="vote-button" onPress={() => toggleVote('1')}>
              <Text>Remove Vote</Text>
            </TouchableOpacity>
          </>
        )}
      </BuildLogContext.Consumer>
    );

    const { getByTestId } = render(
      <ToastProvider>
        <BuildLogProvider>
          <TestVoteRemovalComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

    // Fetch gallery first
    fireEvent.press(getByTestId('fetch-gallery-button'));
    await waitFor(() => {
      expect(getByTestId('vote-count').props.children).toBe(1);
      expect(getByTestId('vote-status').props.children).toBe('voted');
    });

    // Remove vote - Math.max should ensure it doesn't go below 0
    fireEvent.press(getByTestId('vote-button'));
    
    // Should decrement to 0, not go negative
    expect(getByTestId('vote-count').props.children).toBe(0);
    expect(getByTestId('vote-status').props.children).toBe('not-voted');

    await waitFor(() => {
      expect(voteApi.voteAPI.toggleVote).toHaveBeenCalledWith('1');
    });
  });

  it('handles fetchGalleryBuilds with default parameters', async () => {
    const mockBuilds = [{ id: '1', name: 'Gallery Build' }];
    const mockPagination = { hasNextPage: false, totalCount: 1, cursor: null };
    buildsApi.getGalleryBuilds.mockResolvedValueOnce({ 
      data: { builds: mockBuilds, pagination: mockPagination }
    });

    const TestDefaultParamsComponent = () => (
      <BuildLogContext.Consumer>
        {({ galleryBuilds, fetchGalleryBuilds, loading, refreshing, loadingMore }) => (
          <>
            <Text testID="gallery-count">{galleryBuilds.length}</Text>
            <Text testID="loading">{loading ? 'loading' : 'not-loading'}</Text>
            <Text testID="refreshing">{refreshing ? 'refreshing' : 'not-refreshing'}</Text>
            <Text testID="loading-more">{loadingMore ? 'loading-more' : 'not-loading-more'}</Text>
            <TouchableOpacity 
              testID="fetch-default-button" 
              onPress={() => fetchGalleryBuilds()} // Call with no parameters to test defaults
            >
              <Text>Fetch Default</Text>
            </TouchableOpacity>
          </>
        )}
      </BuildLogContext.Consumer>
    );

    const { getByTestId } = render(
      <ToastProvider>
        <BuildLogProvider>
          <TestDefaultParamsComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

    // Call with default parameters (sort='newest', isRefresh=false, loadMore=false)
    fireEvent.press(getByTestId('fetch-default-button'));
    
    await waitFor(() => {
      expect(getByTestId('gallery-count').props.children).toBe(1);
      expect(getByTestId('refreshing').props.children).toBe('not-refreshing');
      expect(getByTestId('loading-more').props.children).toBe('not-loading-more');
    });

    // Should call with default parameters
    expect(buildsApi.getGalleryBuilds).toHaveBeenCalledWith('newest', 10, null);
  });

  it('covers editBuildLog when build ID does not match any logs', async () => {
    const existingBuilds = [
      { id: '1', name: 'Build 1' },
      { id: '2', name: 'Build 2' }
    ];
    const updatedBuild = { id: '999', name: 'Non-existent Build' };

    buildsApi.getMyBuilds.mockResolvedValueOnce({ data: existingBuilds });
    buildsApi.updateBuild.mockResolvedValueOnce({ data: updatedBuild });

    const TestNoMatchEditComponent = () => (
      <BuildLogContext.Consumer>
        {({ buildLogs, fetchBuildLogs, editBuildLog }) => (
          <>
            <Text testID="logs-count">{buildLogs.length}</Text>
            <Text testID="build-1-name">{buildLogs.find(b => b.id === '1')?.name || 'Not found'}</Text>
            <Text testID="build-2-name">{buildLogs.find(b => b.id === '2')?.name || 'Not found'}</Text>
            <TouchableOpacity testID="fetch-logs-button" onPress={fetchBuildLogs}>
              <Text>Fetch Logs</Text>
            </TouchableOpacity>
            <TouchableOpacity testID="edit-button" onPress={() => editBuildLog('999', updatedBuild)}>
              <Text>Edit Non-existent</Text>
            </TouchableOpacity>
          </>
        )}
      </BuildLogContext.Consumer>
    );

    const { getByTestId } = render(
      <ToastProvider>
        <BuildLogProvider>
          <TestNoMatchEditComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

    // Fetch logs first
    fireEvent.press(getByTestId('fetch-logs-button'));
    await waitFor(() => {
      expect(getByTestId('logs-count').props.children).toBe(2);
      expect(getByTestId('build-1-name').props.children).toBe('Build 1');
      expect(getByTestId('build-2-name').props.children).toBe('Build 2');
    });

    // Try to edit non-existent build - should not change existing builds
    fireEvent.press(getByTestId('edit-button'));
    await waitFor(() => {
      expect(buildsApi.updateBuild).toHaveBeenCalledWith('999', updatedBuild);
      // Original builds should remain unchanged (this covers the `log` branch in ternary)
      expect(getByTestId('build-1-name').props.children).toBe('Build 1');
      expect(getByTestId('build-2-name').props.children).toBe('Build 2');
    });
  });
});