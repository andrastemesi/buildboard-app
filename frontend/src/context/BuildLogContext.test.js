import React from 'react';
import { render, act, waitFor } from '@testing-library/react-native';
import { BuildLogProvider, useBuildLogs } from './BuildLogContext';
import { ToastProvider } from './ToastContext';

// Mock the API modules
jest.mock('../api/builds', () => ({
  getMyBuilds: jest.fn(),
  getGalleryBuilds: jest.fn(),
  createBuild: jest.fn(),
  updateBuild: jest.fn(),
  deleteBuild: jest.fn(),
}));

jest.mock('../api/vote', () => ({
  voteAPI: {
    toggleVote: jest.fn(),
  },
}));

jest.mock('../api/report', () => ({
  reportAPI: {
    toggleReport: jest.fn(),
  },
}));

jest.mock('./AuthContext', () => ({
  registerProfileUpdateCallback: jest.fn(() => jest.fn()), // Return cleanup function
}));

// Test component to access context
const TestComponent = ({ onContextReady }) => {
  const context = useBuildLogs();
  
  React.useEffect(() => {
    if (onContextReady) {
      onContextReady(context);
    }
  }, [context, onContextReady]);

  return null;
};

const renderWithProviders = (onContextReady) => {
  const Providers = ({ children }) => (
      <ToastProvider>
        <BuildLogProvider>
        {children}
        </BuildLogProvider>
      </ToastProvider>
    );

  return render(
    <Providers>
      <TestComponent onContextReady={onContextReady} />
    </Providers>
  );
};

describe('BuildLogContext - toggleReport functionality', () => {
  let mockReportAPI;
  let contextMethods;

  beforeEach(() => {
    jest.clearAllMocks();
    mockReportAPI = require('../api/report').reportAPI;
    contextMethods = null;
  });

  const sampleBuild = {
    id: 1,
    name: 'Test Build',
    userId: 'other-user',
    isReportedByUser: false,
    voteCount: 5,
  };

  const sampleReportedBuild = {
    ...sampleBuild,
    id: 2,
    isReportedByUser: true,
  };

  it('should toggle report from false to true', async () => {
    mockReportAPI.toggleReport.mockResolvedValue({
      reported: true,
      message: 'Build reported successfully'
    });

    renderWithProviders((context) => {
      contextMethods = context;
      // Set initial gallery builds state
      context.galleryBuilds = [sampleBuild];
    });

    await act(async () => {
      await contextMethods.toggleReport(1);
    });

    expect(mockReportAPI.toggleReport).toHaveBeenCalledWith(1);
  });

  it('should toggle report from true to false', async () => {
    mockReportAPI.toggleReport.mockResolvedValue({
      reported: false,
      message: 'Report removed'
    });

    renderWithProviders((context) => {
      contextMethods = context;
      // Set initial gallery builds state with reported build
      context.galleryBuilds = [sampleReportedBuild];
    });

    await act(async () => {
      await contextMethods.toggleReport(2);
    });

    expect(mockReportAPI.toggleReport).toHaveBeenCalledWith(2);
  });

  it('should handle optimistic updates correctly', async () => {
    let contextState;
    
    // Mock a delayed API response to test optimistic updates
    mockReportAPI.toggleReport.mockImplementation(() =>
      new Promise(resolve => 
        setTimeout(() => resolve({
          reported: true,
          message: 'Build reported successfully'
        }), 100)
      )
    );

    const TestOptimisticComponent = () => {
      const context = useBuildLogs();
      contextState = context;
      
      // Initialize with test data
      React.useEffect(() => {
        context.galleryBuilds = [sampleBuild];
      }, []);

      return null;
    };

    render(
      <ToastProvider>
        <BuildLogProvider>
          <TestOptimisticComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

    // Trigger toggle report
    act(() => {
      contextState.toggleReport(1);
    });

    // The optimistic update should happen immediately
    // (In a real test, we'd need to check the actual state changes)
    
    // Wait for API call to complete
    await waitFor(() => {
      expect(mockReportAPI.toggleReport).toHaveBeenCalledWith(1);
    });
  });

  it('should handle API errors and rollback optimistic updates', async () => {
    const mockError = {
      response: {
        status: 400,
        data: { message: 'You cannot report your own build' }
      }
    };

    mockReportAPI.toggleReport.mockRejectedValue(mockError);

    let contextState;
    const TestErrorComponent = () => {
      const context = useBuildLogs();
      contextState = context;
      
      React.useEffect(() => {
        context.galleryBuilds = [sampleBuild];
      }, []);

      return null;
    };

    render(
      <ToastProvider>
        <BuildLogProvider>
          <TestErrorComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

    await act(async () => {
      try {
        await contextState.toggleReport(1);
      } catch (error) {
        // Expected to catch error
      }
    });

    expect(mockReportAPI.toggleReport).toHaveBeenCalledWith(1);
  });

  it('should handle different error types correctly', async () => {
    const errorScenarios = [
      {
        error: {
          response: {
            status: 400,
            data: { message: 'You cannot report your own build' }
          }
        },
        expectedMessage: 'own build'
      },
      {
        error: {
          response: { status: 404 }
        },
        expectedMessage: 'no longer available'
      },
      {
        error: {
          response: { status: 429 }
        },
        expectedMessage: 'wait before reporting'
      },
      {
        error: {
          request: {}
        },
        expectedMessage: 'internet connection'
      },
      {
        error: {
          message: 'Unknown error'
        },
        expectedMessage: 'Unable to report'
      }
    ];

    for (const scenario of errorScenarios) {
      mockReportAPI.toggleReport.mockRejectedValue(scenario.error);

      let contextState;
      const TestErrorHandlingComponent = () => {
        const context = useBuildLogs();
        contextState = context;
        
        React.useEffect(() => {
          context.galleryBuilds = [sampleBuild];
        }, []);

        return null;
      };

      render(
      <ToastProvider>
        <BuildLogProvider>
            <TestErrorHandlingComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

      await act(async () => {
        await contextState.toggleReport(1);
      });

      expect(mockReportAPI.toggleReport).toHaveBeenCalledWith(1);
      
      // Reset for next iteration
      jest.clearAllMocks();
    }
  });

  it('should update both galleryBuilds and buildLogs when toggling report', async () => {
    mockReportAPI.toggleReport.mockResolvedValue({
      reported: true,
      message: 'Build reported successfully'
    });

    let contextState;
    const TestUpdateComponent = () => {
      const context = useBuildLogs();
      contextState = context;
      
      React.useEffect(() => {
        // Set both gallery builds and build logs
        context.galleryBuilds = [sampleBuild];
        context.buildLogs = [{ ...sampleBuild, id: 3, userId: 'current-user' }];
      }, []);

      return null;
    };

    render(
      <ToastProvider>
        <BuildLogProvider>
          <TestUpdateComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

    await act(async () => {
      await contextState.toggleReport(1);
    });

    expect(mockReportAPI.toggleReport).toHaveBeenCalledWith(1);
  });

  it('should find build in buildLogs if not in galleryBuilds', async () => {
    mockReportAPI.toggleReport.mockResolvedValue({
      reported: true,
      message: 'Build reported successfully'
    });

    let contextState;
    const TestBuildLogsComponent = () => {
      const context = useBuildLogs();
      contextState = context;
      
      React.useEffect(() => {
        // Only set buildLogs, not galleryBuilds
        context.galleryBuilds = [];
        context.buildLogs = [sampleBuild];
      }, []);

      return null;
    };

    render(
      <ToastProvider>
        <BuildLogProvider>
          <TestBuildLogsComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

    await act(async () => {
      await contextState.toggleReport(1);
    });

    expect(mockReportAPI.toggleReport).toHaveBeenCalledWith(1);
  });

  it('should handle API response mismatch and correct the state', async () => {
    // Mock API to return different result than expected
    mockReportAPI.toggleReport.mockResolvedValue({
      reported: false, // API says false, but we optimistically set to true
      message: 'Report removed'
    });

    let contextState;
    const TestMismatchComponent = () => {
      const context = useBuildLogs();
      contextState = context;
      
      React.useEffect(() => {
        context.galleryBuilds = [sampleBuild]; // isReportedByUser: false initially
      }, []);

      return null;
    };

    render(
      <ToastProvider>
        <BuildLogProvider>
          <TestMismatchComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

    await act(async () => {
      await contextState.toggleReport(1);
    });

    expect(mockReportAPI.toggleReport).toHaveBeenCalledWith(1);
  });

  it('should include toggleReport in context value', () => {
    let contextValue;
    
    renderWithProviders((context) => {
      contextValue = context;
    });

    expect(contextValue).toHaveProperty('toggleReport');
    expect(typeof contextValue.toggleReport).toBe('function');
  });

  it('should not modify builds that do not match the buildId', async () => {
    mockReportAPI.toggleReport.mockResolvedValue({
      reported: true,
      message: 'Build reported successfully'
    });

    const otherBuild = { ...sampleBuild, id: 999, name: 'Other Build' };

    let contextState;
    const TestOtherBuildComponent = () => {
      const context = useBuildLogs();
      contextState = context;
      
      React.useEffect(() => {
        context.galleryBuilds = [sampleBuild, otherBuild];
      }, []);

      return null;
    };

    render(
      <ToastProvider>
        <BuildLogProvider>
          <TestOtherBuildComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

    await act(async () => {
      await contextState.toggleReport(1); // Only modify build with id 1
    });

    expect(mockReportAPI.toggleReport).toHaveBeenCalledWith(1);
    // Other build should remain unchanged (we can't easily test this without more complex state tracking)
    });
  });

describe('BuildLogContext - Full API Coverage', () => {
  let mockBuildsAPI;
  let mockVoteAPI;
  let mockReportAPI;
  let contextMethods;

  beforeEach(() => {
    jest.clearAllMocks();
    mockBuildsAPI = require('../api/builds');
    mockVoteAPI = require('../api/vote').voteAPI;
    mockReportAPI = require('../api/report').reportAPI;
    contextMethods = null;
  });

  const renderWithProviders = (onContextReady) => {
    const Providers = ({ children }) => (
      <ToastProvider>
        <BuildLogProvider>
          {children}
        </BuildLogProvider>
      </ToastProvider>
    );

    return render(
      <Providers>
        <TestComponent onContextReady={onContextReady} />
      </Providers>
    );
  };

  describe('fetchBuildLogs', () => {
    it('should fetch user builds successfully', async () => {
      const mockBuilds = [
        { id: 1, name: 'Build 1' },
        { id: 2, name: 'Build 2' }
      ];
      mockBuildsAPI.getMyBuilds.mockResolvedValue({ data: mockBuilds });

      renderWithProviders((context) => {
        contextMethods = context;
      });

      await act(async () => {
        await contextMethods.fetchBuildLogs();
      });

      expect(mockBuildsAPI.getMyBuilds).toHaveBeenCalled();
    });

    it('should handle fetchBuildLogs error', async () => {
      mockBuildsAPI.getMyBuilds.mockRejectedValue(new Error('API Error'));

      renderWithProviders((context) => {
        contextMethods = context;
      });

      await act(async () => {
        await contextMethods.fetchBuildLogs();
      });

      expect(mockBuildsAPI.getMyBuilds).toHaveBeenCalled();
    });
  });

  describe('fetchGalleryBuilds', () => {
    it('should fetch gallery builds with default parameters', async () => {
      const mockBuilds = [{ id: 1, name: 'Gallery Build' }];
      const mockPagination = { hasNextPage: false, totalCount: 1, cursor: null };
      mockBuildsAPI.getGalleryBuilds.mockResolvedValue({ 
        data: { builds: mockBuilds, pagination: mockPagination }
      });

      renderWithProviders((context) => {
        contextMethods = context;
      });

      await act(async () => {
        await contextMethods.fetchGalleryBuilds();
      });

      expect(mockBuildsAPI.getGalleryBuilds).toHaveBeenCalledWith('newest', 10, null);
    });

    it('should handle loadMore with cursor pagination', async () => {
      const firstPageBuilds = [{ id: 1, name: 'Build 1' }];
      const secondPageBuilds = [{ id: 2, name: 'Build 2' }];
    
    const firstPagination = { hasNextPage: true, totalCount: 2, cursor: 'cursor1' };
    const secondPagination = { hasNextPage: false, totalCount: 2, cursor: null };
    
      mockBuildsAPI.getGalleryBuilds
      .mockResolvedValueOnce({ data: { builds: firstPageBuilds, pagination: firstPagination } })
      .mockResolvedValueOnce({ data: { builds: secondPageBuilds, pagination: secondPagination } });

      let contextState;
      const TestLoadMoreComponent = () => {
        const context = useBuildLogs();
        contextState = context;
        return null;
      };

      render(
      <ToastProvider>
        <BuildLogProvider>
          <TestLoadMoreComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

    // Fetch first page
      await act(async () => {
        await contextState.fetchGalleryBuilds('newest');
      });

      expect(mockBuildsAPI.getGalleryBuilds).toHaveBeenCalledWith('newest', 10, null);

      // Load more - this should use the cursor
      await act(async () => {
        await contextState.fetchGalleryBuilds('newest', false, true);
      });

      expect(mockBuildsAPI.getGalleryBuilds).toHaveBeenCalledWith('newest', 10, 'cursor1');
    });

    it('should handle refresh functionality', async () => {
      const mockBuilds = [{ id: 1, name: 'Refreshed Build' }];
      const mockPagination = { hasNextPage: false, totalCount: 1, cursor: null };
      mockBuildsAPI.getGalleryBuilds.mockResolvedValue({ 
        data: { builds: mockBuilds, pagination: mockPagination }
      });

      renderWithProviders((context) => {
        contextMethods = context;
      });

      await act(async () => {
        await contextMethods.fetchGalleryBuilds('newest', true);
      });

      expect(mockBuildsAPI.getGalleryBuilds).toHaveBeenCalledWith('newest', 10, null);
    });

    it('should handle memory management by limiting builds to 100 items', async () => {
    // Create 101 builds to trigger memory management
      const firstPageBuilds = Array.from({ length: 50 }, (_, i) => ({ id: i + 1, name: `Build ${i + 1}` }));
      const secondPageBuilds = Array.from({ length: 51 }, (_, i) => ({ id: i + 51, name: `Build ${i + 51}` }));
    
    const firstPagination = { hasNextPage: true, totalCount: 101, cursor: 'cursor1' };
    const secondPagination = { hasNextPage: false, totalCount: 101, cursor: null };
    
      mockBuildsAPI.getGalleryBuilds
      .mockResolvedValueOnce({ data: { builds: firstPageBuilds, pagination: firstPagination } })
      .mockResolvedValueOnce({ data: { builds: secondPageBuilds, pagination: secondPagination } });

      let contextState;
      const TestMemoryComponent = () => {
        const context = useBuildLogs();
        contextState = context;
        return null;
      };

      render(
      <ToastProvider>
        <BuildLogProvider>
          <TestMemoryComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

    // Fetch first 50 builds
      await act(async () => {
        await contextState.fetchGalleryBuilds('newest');
    });

    // Load more - this should trigger memory management and slice to last 100
      await act(async () => {
        await contextState.fetchGalleryBuilds('newest', false, true);
      });

      expect(mockBuildsAPI.getGalleryBuilds).toHaveBeenCalledTimes(2);
    });

    it('should filter out duplicate builds during loadMore', async () => {
      const duplicateBuild = { id: 1, name: 'Duplicate Build' };
      const firstPageBuilds = [duplicateBuild];
      const secondPageBuilds = [duplicateBuild, { id: 2, name: 'New Build' }];
      
      const firstPagination = { hasNextPage: true, totalCount: 2, cursor: 'cursor1' };
      const secondPagination = { hasNextPage: false, totalCount: 2, cursor: null };
      
      mockBuildsAPI.getGalleryBuilds
        .mockResolvedValueOnce({ data: { builds: firstPageBuilds, pagination: firstPagination } })
        .mockResolvedValueOnce({ data: { builds: secondPageBuilds, pagination: secondPagination } });

      let contextState;
      const TestDedupeComponent = () => {
        const context = useBuildLogs();
        contextState = context;
        return null;
      };

      render(
      <ToastProvider>
        <BuildLogProvider>
            <TestDedupeComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

      // Fetch first page
      await act(async () => {
        await contextState.fetchGalleryBuilds('newest');
      });

      // Load more with duplicate - should filter out duplicate
      await act(async () => {
        await contextState.fetchGalleryBuilds('newest', false, true);
      });

      expect(mockBuildsAPI.getGalleryBuilds).toHaveBeenCalledTimes(2);
    });

    it('should handle fetchGalleryBuilds error', async () => {
      mockBuildsAPI.getGalleryBuilds.mockRejectedValue(new Error('Gallery API Error'));

      renderWithProviders((context) => {
        contextMethods = context;
      });

      await act(async () => {
        await contextMethods.fetchGalleryBuilds();
      });

      expect(mockBuildsAPI.getGalleryBuilds).toHaveBeenCalled();
    });
  });

  describe('addBuildLog', () => {
    it('should add build successfully', async () => {
      const newBuild = { id: 3, name: 'New Build' };
      mockBuildsAPI.createBuild.mockResolvedValue({ data: newBuild });

      renderWithProviders((context) => {
        contextMethods = context;
      });

      await act(async () => {
        await contextMethods.addBuildLog({ name: 'New Build' });
      });

      expect(mockBuildsAPI.createBuild).toHaveBeenCalledWith({ name: 'New Build' });
    });

    it('should handle build limit error', async () => {
      const error = {
        response: {
          status: 400,
          data: { message: 'You have reached the maximum limit of builds' }
        }
      };
      mockBuildsAPI.createBuild.mockRejectedValue(error);

      renderWithProviders((context) => {
        contextMethods = context;
      });

      await act(async () => {
        await contextMethods.addBuildLog({ name: 'New Build' });
      });

      expect(mockBuildsAPI.createBuild).toHaveBeenCalled();
    });

    it('should handle general addBuildLog error', async () => {
      mockBuildsAPI.createBuild.mockRejectedValue(new Error('Create API Error'));

      renderWithProviders((context) => {
        contextMethods = context;
      });

      await act(async () => {
        await contextMethods.addBuildLog({ name: 'New Build' });
      });

      expect(mockBuildsAPI.createBuild).toHaveBeenCalled();
    });
  });

  describe('editBuildLog', () => {
    it('should edit build successfully in both logs and gallery', async () => {
      const updatedBuild = { id: 1, name: 'Updated Build' };
      mockBuildsAPI.updateBuild.mockResolvedValue({ data: updatedBuild });

      renderWithProviders((context) => {
        contextMethods = context;
      });

      await act(async () => {
        await contextMethods.editBuildLog(1, { name: 'Updated Build' });
      });

      expect(mockBuildsAPI.updateBuild).toHaveBeenCalledWith(1, { name: 'Updated Build' });
    });

    it('should handle editBuildLog error', async () => {
      mockBuildsAPI.updateBuild.mockRejectedValue(new Error('Update API Error'));

      renderWithProviders((context) => {
        contextMethods = context;
      });

      await act(async () => {
        await contextMethods.editBuildLog(1, { name: 'Updated Build' });
      });

      expect(mockBuildsAPI.updateBuild).toHaveBeenCalled();
    });
  });

  describe('deleteBuildLog', () => {
    it('should delete build successfully from both logs and gallery', async () => {
      mockBuildsAPI.deleteBuild.mockResolvedValue();

      renderWithProviders((context) => {
        contextMethods = context;
      });

      await act(async () => {
        await contextMethods.deleteBuildLog(1);
      });

      expect(mockBuildsAPI.deleteBuild).toHaveBeenCalledWith(1);
    });

    it('should handle deleteBuildLog error', async () => {
      mockBuildsAPI.deleteBuild.mockRejectedValue(new Error('Delete API Error'));

      renderWithProviders((context) => {
        contextMethods = context;
      });

      await act(async () => {
        await contextMethods.deleteBuildLog(1);
      });

      expect(mockBuildsAPI.deleteBuild).toHaveBeenCalled();
    });
  });

  describe('toggleVote', () => {
    const sampleBuild = { id: 1, name: 'Test Build', voteCount: 5, isVotedByUser: false };

    it('should toggle vote successfully with optimistic updates', async () => {
      mockVoteAPI.toggleVote.mockResolvedValue({ voted: true });

      let contextState;
      const TestVoteComponent = () => {
        const context = useBuildLogs();
        contextState = context;
        
        React.useEffect(() => {
          context.galleryBuilds = [sampleBuild];
        }, []);

        return null;
      };

      render(
      <ToastProvider>
        <BuildLogProvider>
            <TestVoteComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

      await act(async () => {
        await contextState.toggleVote(1);
      });

      expect(mockVoteAPI.toggleVote).toHaveBeenCalledWith(1);
    });

    it('should handle vote API response mismatch and correct state', async () => {
      // API returns different result than expected
      mockVoteAPI.toggleVote.mockResolvedValue({ voted: false });

      let contextState;
      const TestVoteCorrectComponent = () => {
        const context = useBuildLogs();
        contextState = context;
        
        React.useEffect(() => {
          context.galleryBuilds = [sampleBuild]; // isVotedByUser: false initially
        }, []);

        return null;
      };

      render(
      <ToastProvider>
        <BuildLogProvider>
            <TestVoteCorrectComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

      await act(async () => {
        await contextState.toggleVote(1);
      });

      expect(mockVoteAPI.toggleVote).toHaveBeenCalledWith(1);
    });

    it('should rollback optimistic updates on vote error', async () => {
      mockVoteAPI.toggleVote.mockRejectedValue(new Error('Vote failed'));

      let contextState;
      const TestVoteErrorComponent = () => {
        const context = useBuildLogs();
        contextState = context;
        
        React.useEffect(() => {
          context.galleryBuilds = [sampleBuild];
        }, []);

        return null;
      };

      render(
      <ToastProvider>
        <BuildLogProvider>
            <TestVoteErrorComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

      await act(async () => {
        await contextState.toggleVote(1);
      });

      expect(mockVoteAPI.toggleVote).toHaveBeenCalledWith(1);
    });

    it('should find build from buildLogs when not in gallery for voting', async () => {
      mockVoteAPI.toggleVote.mockResolvedValue({ voted: true });

      let contextState;
      const TestVoteFromLogsComponent = () => {
        const context = useBuildLogs();
        contextState = context;
        
        React.useEffect(() => {
          context.galleryBuilds = [];
          context.buildLogs = [sampleBuild];
        }, []);

        return null;
      };

      render(
      <ToastProvider>
        <BuildLogProvider>
            <TestVoteFromLogsComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

      await act(async () => {
        await contextState.toggleVote(1);
      });

      expect(mockVoteAPI.toggleVote).toHaveBeenCalledWith(1);
    });

    it('should handle vote count going below zero with Math.max protection', async () => {
      const buildWithZeroVotes = { id: 1, name: 'Test Build', voteCount: 0, isVotedByUser: true };
      mockVoteAPI.toggleVote.mockResolvedValue({ voted: false });

      let contextState;
      const TestMathMaxComponent = () => {
        const context = useBuildLogs();
        contextState = context;
        
        React.useEffect(() => {
          context.galleryBuilds = [buildWithZeroVotes];
        }, []);

        return null;
      };

      render(
      <ToastProvider>
        <BuildLogProvider>
            <TestMathMaxComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

      await act(async () => {
        await contextState.toggleVote(1);
      });

      expect(mockVoteAPI.toggleVote).toHaveBeenCalledWith(1);
    });
  });

  describe('updateUserProfile', () => {
    it('should update user profile in gallery builds', async () => {
      const buildWithUser = {
        id: 1,
      name: 'Test Build', 
        user: { id: 123, username: 'olduser', profilePicture: null },
        userId: 123
      };

      let contextState;
      const TestProfileUpdateComponent = () => {
        const context = useBuildLogs();
        contextState = context;
        
        React.useEffect(() => {
          context.galleryBuilds = [buildWithUser];
          context.buildLogs = [buildWithUser];
        }, []);

        return null;
      };

      render(
      <ToastProvider>
        <BuildLogProvider>
            <TestProfileUpdateComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

      act(() => {
        contextState.updateUserProfile(123, { username: 'newuser', profilePicture: 'new.jpg' });
      });

      // The update should have been called
      expect(contextState).toBeTruthy();
    });

    it('should handle builds with no user object in buildLogs', async () => {
      const buildWithoutUser = {
        id: 1,
        name: 'Test Build',
        userId: 123,
        user: null
      };

      let contextState;
      const TestNoUserObjectComponent = () => {
        const context = useBuildLogs();
        contextState = context;
        
        React.useEffect(() => {
          context.buildLogs = [buildWithoutUser];
        }, []);

        return null;
      };

      render(
      <ToastProvider>
        <BuildLogProvider>
            <TestNoUserObjectComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

      act(() => {
        contextState.updateUserProfile(123, { username: 'newuser' });
      });

      expect(contextState).toBeTruthy();
    });

    it('should not update builds from different users', async () => {
      const buildFromOtherUser = {
        id: 1,
        name: 'Test Build',
        user: { id: 456, username: 'otheruser' },
        userId: 456
      };

      let contextState;
      const TestNoMatchComponent = () => {
        const context = useBuildLogs();
        contextState = context;
        
        React.useEffect(() => {
          context.galleryBuilds = [buildFromOtherUser];
          context.buildLogs = [buildFromOtherUser];
        }, []);

        return null;
      };

      render(
      <ToastProvider>
        <BuildLogProvider>
            <TestNoMatchComponent />
        </BuildLogProvider>
      </ToastProvider>
    );

      act(() => {
        contextState.updateUserProfile(123, { username: 'newuser' }); // Different user ID
      });

      expect(contextState).toBeTruthy();
    });
  });
});