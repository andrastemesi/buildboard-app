import React from 'react';
import { render, fireEvent, waitFor, act } from '@testing-library/react-native';
import UserProfileScreen from './UserProfileScreen';
import { useBuildLogs } from '../../context/BuildLogContext';
import { getUserBuilds } from '../../api/users';

// Mock the context
jest.mock('../../context/BuildLogContext');
jest.mock('../../api/users');

// Mock dependencies
jest.mock('@expo/vector-icons', () => ({
  Ionicons: 'Ionicons',
}));

jest.mock('expo-linear-gradient', () => ({
  LinearGradient: 'LinearGradient',
}));

jest.mock('expo-status-bar', () => ({
  StatusBar: 'StatusBar',
}));

jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: 'SafeAreaView',
}));

jest.mock('../../components/Shared/CustomModal', () => {
  return function CustomModal({ visible, onConfirm, onCancel, title, message, confirmText, cancelText }) {
    if (!visible) return null;
    return (
      <>
        <text testID="modal-title">{title}</text>
        <text testID="modal-message">{message}</text>
        <button testID="modal-confirm" onPress={onConfirm}>{confirmText}</button>
        <button testID="modal-cancel" onPress={onCancel}>{cancelText}</button>
      </>
    );
  };
});

jest.mock('../../utils/userBadges', () => ({
  getUserBadges: jest.fn(() => [
    { key: 'new-builder', text: 'NEW BUILDER' },
    { key: 'join-tier', text: '10+ DAYS' },
  ]),
}));

const mockNavigation = {
  navigate: jest.fn(),
  push: jest.fn(),
  replace: jest.fn(),
  goBack: jest.fn(),
  canGoBack: jest.fn(() => true),
  setOptions: jest.fn(),
  getState: jest.fn(() => ({
    routes: [
      { name: 'BuildLogList' },
      { name: 'UserProfile', params: { userId: 2 } }
    ],
    index: 1
  })),
};

const mockRoute = {
  params: {
    userId: 2,
  },
};

const mockUserProfile = {
  id: 2,
  username: 'testuser',
  profilePicture: null,
  buildCount: 3,
  totalUpvotes: 15,
  joinTier: '10+',
  isFirstUser: false,
  support: false,
};

const mockBuilds = [
  {
    id: 1,
    name: 'Test Build 1',
    photos: ['https://example.com/photo1.jpg'],
    voteCount: 5,
    commentCount: 2,
    isVotedByUser: false,
    isReportedByUser: false,
    customCase: 'Custom Case',
    case: null,
    user: {
      id: 2,
      username: 'testuser',
      profilePicture: null,
      buildCount: 3,
      totalUpvotes: 15,
      joinTier: '10+',
      isFirstUser: false,
      support: false,
    },
  },
  {
    id: 2,
    name: 'Test Build 2',
    photos: [],
    voteCount: 1,
    commentCount: 0,
    isVotedByUser: true,
    isReportedByUser: false,
    customCase: null,
    case: { name: 'Standard Case' },
    user: {
      id: 2,
      username: 'testuser',
      profilePicture: null,
      buildCount: 3,
      totalUpvotes: 15,
      joinTier: '10+',
      isFirstUser: false,
      support: false,
    },
  },
];

const mockUseBuildLogs = {
  reportUser: jest.fn(),
  addUserBuild: jest.fn(),
  removeUserBuilds: jest.fn(),
  galleryBuilds: [],
};

describe('UserProfileScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useBuildLogs.mockReturnValue(mockUseBuildLogs);
    getUserBuilds.mockResolvedValue({
      data: {
        user: mockUserProfile,
        builds: mockBuilds,
      },
    });
    
    // Reset navigation mock
    mockNavigation.getState.mockReturnValue({
      routes: [
        { name: 'BuildLogList' },
        { name: 'UserProfile', params: { userId: 2 } }
      ],
      index: 1
    });
  });

  const renderComponent = (props = {}) => {
    const TestWrapper = () => {
      const [header, setHeader] = React.useState(null);
      
      React.useEffect(() => {
        const originalSetOptions = mockNavigation.setOptions;
        const newSetOptions = jest.fn((options) => {
          if (options.headerRight) {
            setHeader(options.headerRight());
          } else {
            setHeader(null);
          }
          // Call original to maintain test expectations
          originalSetOptions(options);
        });
        
        // Copy all properties from the original mock
        Object.setPrototypeOf(newSetOptions, originalSetOptions);
        Object.getOwnPropertyNames(originalSetOptions).forEach(prop => {
          if (prop !== 'name' && prop !== 'length' && prop !== 'prototype') {
            newSetOptions[prop] = originalSetOptions[prop];
          }
        });
        
        mockNavigation.setOptions = newSetOptions;
        
        return () => {
          mockNavigation.setOptions = originalSetOptions;
        };
      }, []);
      
      return (
        <>
          <UserProfileScreen
            navigation={mockNavigation}
            route={mockRoute}
            {...props}
          />
          {header}
        </>
      );
    };
    
    return render(<TestWrapper />);
  };

  describe('Initial Loading', () => {
    it('should show loading state initially', async () => {
      getUserBuilds.mockImplementation(() => new Promise(() => {})); // Never resolves
      
      const { getByText } = renderComponent();
      
      expect(getByText('Loading profile...')).toBeTruthy();
    });

    it('should fetch user profile on mount', async () => {
      renderComponent();
      
      await waitFor(() => {
        expect(getUserBuilds).toHaveBeenCalledWith(2);
      });
    });

    it('should cleanup builds on unmount', () => {
      const { unmount } = renderComponent();
      
      unmount();
      
      expect(mockUseBuildLogs.removeUserBuilds).toHaveBeenCalledWith(2);
    });

    it('should set header options with report button', async () => {
      renderComponent();
      
      await waitFor(() => {
        expect(mockNavigation.setOptions).toHaveBeenCalledWith(
          expect.objectContaining({
            headerRight: expect.any(Function)
          })
        );
      });
    });
  });

  describe('Successful Data Loading', () => {
    it('should display user profile information', async () => {
      const { getByText } = renderComponent();
      
      await waitFor(() => {
        expect(getByText('testuser')).toBeTruthy();
        expect(getByText('15 total upvotes')).toBeTruthy();
      });
    });

    it('should display user badges', async () => {
      const { getByText } = renderComponent();
      
      await waitFor(() => {
        expect(getByText('NEW BUILDER')).toBeTruthy();
        expect(getByText('10+ DAYS')).toBeTruthy();
      });
    });

    it('should display builds in grid format', async () => {
      const { getByText, getByTestId } = renderComponent();
      
      await waitFor(() => {
        expect(getByText('Test Build 1')).toBeTruthy();
        expect(getByText('Test Build 2')).toBeTruthy();
        expect(getByText('Custom Case')).toBeTruthy();
        expect(getByText('Standard Case')).toBeTruthy();
        expect(getByTestId('user-build-item-1')).toBeTruthy();
        expect(getByTestId('user-build-item-2')).toBeTruthy();
      });
    });

    it('should show correct vote counts', async () => {
      const { getByText } = renderComponent();
      
      await waitFor(() => {
        expect(getByText('↑5')).toBeTruthy();
        expect(getByText('↑1')).toBeTruthy();
      });
    });
  });

  describe('Error Handling', () => {
    it('should display error message when user not found', async () => {
      getUserBuilds.mockRejectedValue({
        response: { status: 404 },
      });
      
      const { getByText } = renderComponent();
      
      await waitFor(() => {
        expect(getByText('Unable to load profile')).toBeTruthy();
        expect(getByText('User not found or is no longer available.')).toBeTruthy();
      });
    });

    it('should display error message when access forbidden', async () => {
      getUserBuilds.mockRejectedValue({
        response: { status: 403 },
      });
      
      const { getByText } = renderComponent();
      
      await waitFor(() => {
        expect(getByText('You cannot view this user\'s profile.')).toBeTruthy();
      });
    });

    it('should display generic error message for other errors', async () => {
      getUserBuilds.mockRejectedValue(new Error('Network error'));
      
      const { getByText } = renderComponent();
      
      await waitFor(() => {
        expect(getByText('Failed to load user profile. Please try again.')).toBeTruthy();
      });
    });

    it('should show retry button and allow retry', async () => {
      getUserBuilds
        .mockRejectedValueOnce(new Error('Network error'))
        .mockResolvedValueOnce({
          data: {
            user: mockUserProfile,
            builds: mockBuilds,
          },
        });
      
      const { getByText } = renderComponent();
      
      await waitFor(() => {
        expect(getByText('Try Again')).toBeTruthy();
      });
      
      fireEvent.press(getByText('Try Again'));
      
      await waitFor(() => {
        expect(getUserBuilds).toHaveBeenCalledTimes(2);
        expect(getByText('testuser')).toBeTruthy();
      });
    });

    it('should clear header options when no user profile loaded', async () => {
      getUserBuilds.mockRejectedValue(new Error('Network error'));
      
      renderComponent();
      
      await waitFor(() => {
        expect(mockNavigation.setOptions).toHaveBeenCalledWith({
          headerRight: undefined,
        });
      });
    });
  });

  describe('User Interactions', () => {
    it('should navigate to build detail when build is pressed (non-own profile)', async () => {
      // Mock non-own profile navigation state
      mockNavigation.getState.mockReturnValue({
        routes: [
          { name: 'Gallery' },
          { name: 'UserProfile', params: { userId: 2 } }
        ],
        index: 1
      });

      const { getByTestId } = renderComponent();
      
      await waitFor(() => {
        expect(getByTestId('user-build-item-1')).toBeTruthy();
      });
      
      fireEvent.press(getByTestId('user-build-item-1'));
      
      expect(mockUseBuildLogs.addUserBuild).toHaveBeenCalledWith(mockBuilds[0]);
      expect(mockNavigation.push).toHaveBeenCalledWith('BuildLogDetail', {
        buildId: 1,
        fromUserProfile: true,
        sourceUserId: 2,
        buildData: mockBuilds[0]
      });
    });

    it('should replace screen when navigating from own profile', async () => {
      // Mock own profile navigation state (has BuildLogList)
      mockNavigation.getState.mockReturnValue({
        routes: [
          { name: 'BuildLogList' },
          { name: 'UserProfile', params: { userId: 2 } }
        ],
        index: 1
      });

      const { getByTestId } = renderComponent();
      
      await waitFor(() => {
        expect(getByTestId('user-build-item-1')).toBeTruthy();
      });
      
      fireEvent.press(getByTestId('user-build-item-1'));
      
      expect(mockNavigation.replace).toHaveBeenCalledWith('BuildLogDetail', {
        buildId: 1,
        fromUserProfile: true,
        sourceUserId: 2,
        buildData: mockBuilds[0]
      });
    });

    it('should handle duplicate build navigation by popping back', async () => {
      // Mock navigation state with existing BuildLogDetail
      mockNavigation.getState.mockReturnValue({
        routes: [
          { name: 'Gallery' },
          { name: 'BuildLogDetail', params: { buildId: 1 } },
          { name: 'UserProfile', params: { userId: 2 } }
        ],
        index: 2
      });

      const { getByTestId } = renderComponent();
      
      await waitFor(() => {
        expect(getByTestId('user-build-item-1')).toBeTruthy();
      });
      
      fireEvent.press(getByTestId('user-build-item-1'));
      
      // Should navigate back instead of creating duplicate
      expect(mockNavigation.goBack).toHaveBeenCalled();
      expect(mockNavigation.push).not.toHaveBeenCalled();
    });

    it('should handle addUserBuild error gracefully', async () => {
      const consoleSpy = jest.spyOn(console, 'warn').mockImplementation();
      mockUseBuildLogs.addUserBuild.mockImplementation(() => {
        throw new Error('Context error');
      });

      mockNavigation.getState.mockReturnValue({
        routes: [
          { name: 'Gallery' },
          { name: 'UserProfile', params: { userId: 2 } }
        ],
        index: 1
      });

      const { getByTestId } = renderComponent();
      
      await waitFor(() => {
        expect(getByTestId('user-build-item-1')).toBeTruthy();
      });
      
      fireEvent.press(getByTestId('user-build-item-1'));
      
      expect(consoleSpy).toHaveBeenCalledWith('Failed to add user build to context:', expect.any(Error));
      expect(mockNavigation.push).toHaveBeenCalled(); // Navigation should still proceed
      
      consoleSpy.mockRestore();
    });

    it('should support pull-to-refresh', async () => {
      const { getByTestId } = renderComponent();
      
      await waitFor(() => {
        expect(getByTestId('user-profile-flatlist')).toBeTruthy();
      });
      
      // Reset the mock to track refresh calls
      getUserBuilds.mockClear();
      
      // Simulate pull to refresh
      const refreshControl = getByTestId('refresh-control');
      fireEvent(refreshControl, 'refresh');
      
      expect(getUserBuilds).toHaveBeenCalledWith(2);
    });
  });

  describe('Report User Functionality', () => {
    it('should open report modal when report button is pressed', async () => {
      const { getByTestId } = renderComponent();
      
      await waitFor(() => {
        expect(getByTestId('report-user-button')).toBeTruthy();
      });
      
      fireEvent.press(getByTestId('report-user-button'));
      
      await waitFor(() => {
        expect(getByTestId('modal-title')).toBeTruthy();
        expect(getByTestId('modal-message')).toBeTruthy();
      });
    });

    it('should cancel report when cancel button is pressed', async () => {
      const { getByTestId, queryByTestId } = renderComponent();
      
      await waitFor(() => {
        expect(getByTestId('report-user-button')).toBeTruthy();
      });
      
      fireEvent.press(getByTestId('report-user-button'));
      
      await waitFor(() => {
        expect(getByTestId('modal-cancel')).toBeTruthy();
      });
      
      fireEvent.press(getByTestId('modal-cancel'));
      
      await waitFor(() => {
        expect(queryByTestId('modal-title')).toBeNull();
      });
    });

    it('should call reportUser and navigate back when confirmed', async () => {
      mockUseBuildLogs.reportUser.mockResolvedValue(true);
      
      const { getByTestId } = renderComponent();
      
      await waitFor(() => {
        expect(getByTestId('report-user-button')).toBeTruthy();
      });
      
      fireEvent.press(getByTestId('report-user-button'));
      
      await waitFor(() => {
        expect(getByTestId('modal-confirm')).toBeTruthy();
      });
      
      await act(async () => {
        fireEvent.press(getByTestId('modal-confirm'));
      });
      
      await waitFor(() => {
        expect(mockUseBuildLogs.reportUser).toHaveBeenCalledWith(2);
        expect(mockNavigation.goBack).toHaveBeenCalled();
      });
    });

    it('should handle report user error', async () => {
      mockUseBuildLogs.reportUser.mockRejectedValue(new Error('Report failed'));
      
      const { getByTestId } = renderComponent();
      
      await waitFor(() => {
        expect(getByTestId('report-user-button')).toBeTruthy();
      });
      
      fireEvent.press(getByTestId('report-user-button'));
      fireEvent.press(getByTestId('modal-confirm'));
      
      await waitFor(() => {
        expect(mockUseBuildLogs.reportUser).toHaveBeenCalledWith(2);
        // Should not navigate back on error
        expect(mockNavigation.goBack).not.toHaveBeenCalled();
      });
    });
  });

  describe('Empty State', () => {
    it('should show empty state when user has no builds', async () => {
      getUserBuilds.mockResolvedValue({
        data: {
          user: mockUserProfile,
          builds: [],
        },
      });
      
      const { getByText } = renderComponent();
      
      await waitFor(() => {
        expect(getByText('No builds to show')).toBeTruthy();
        expect(getByText('This user hasn\'t shared any builds yet.')).toBeTruthy();
      });
    });

    it('should show correct count for zero builds', async () => {
      const userWithNoBuilds = { ...mockUserProfile, buildCount: 0, totalUpvotes: 0 };
      getUserBuilds.mockResolvedValue({
        data: {
          user: userWithNoBuilds,
          builds: [],
        },
      });
      
      const { getByText } = renderComponent();
      
      await waitFor(() => {
        expect(getByText('0 total upvotes')).toBeTruthy();
      });
    });
  });

  describe('Component Value Formatting', () => {
    it('should format component values correctly', async () => {
      const buildsWithDifferentComponents = [
        {
          id: 1,
          name: 'Kit Build',
          photos: [],
          voteCount: 0,
          commentCount: 0,
          isVotedByUser: false,
          isReportedByUser: false,
          customCase: null,
          case: null,
          partOfKit: true,
          user: mockUserProfile,
        },
        {
          id: 2,
          name: 'Custom Build',
          photos: [],
          voteCount: 0,
          commentCount: 0,
          isVotedByUser: false,
          isReportedByUser: false,
          customCase: 'My Custom Case',
          case: null,
          user: mockUserProfile,
        },
        {
          id: 3,
          name: 'Catalog Build',
          photos: [],
          voteCount: 0,
          commentCount: 0,
          isVotedByUser: false,
          isReportedByUser: false,
          customCase: null,
          case: { name: 'Catalog Case' },
          user: mockUserProfile,
        },
        {
          id: 4,
          name: 'N/A Build',
          photos: [],
          voteCount: 0,
          commentCount: 0,
          isVotedByUser: false,
          isReportedByUser: false,
          customCase: '',
          case: null,
          user: mockUserProfile,
        },
      ];

      getUserBuilds.mockResolvedValue({
        data: {
          user: mockUserProfile,
          builds: buildsWithDifferentComponents,
        },
      });
      
      const { getByText } = renderComponent();
      
      await waitFor(() => {
        expect(getByText('Part of the kit')).toBeTruthy();
        expect(getByText('My Custom Case')).toBeTruthy();
        expect(getByText('Catalog Case')).toBeTruthy();
        expect(getByText('N/A')).toBeTruthy();
      });
    });
  });

  describe('Build Images', () => {
    it('should show photo placeholder when build has no photos', async () => {
      const { getByText } = renderComponent();
      
      await waitFor(() => {
        expect(getByText('📷')).toBeTruthy();
        expect(getByText('No photos')).toBeTruthy();
      });
    });

    it('should display build item with photo when available', async () => {
      const { getByTestId } = renderComponent();
      
      await waitFor(() => {
        // The first build has photos
        const buildItem = getByTestId('user-build-item-1');
        expect(buildItem).toBeTruthy();
      });
    });
  });

  describe('Accessibility and Performance', () => {
    it('should have proper testIDs for testing', async () => {
      const { getByTestId } = renderComponent();
      
      await waitFor(() => {
        expect(getByTestId('user-build-item-1')).toBeTruthy();
        expect(getByTestId('user-build-item-2')).toBeTruthy();
        expect(getByTestId('user-profile-flatlist')).toBeTruthy();
      });
    });

    it('should handle large number of builds efficiently', async () => {
      const manyBuilds = Array.from({ length: 50 }, (_, index) => ({
        ...mockBuilds[0],
        id: index + 1,
        name: `Build ${index + 1}`,
      }));

      getUserBuilds.mockResolvedValue({
        data: {
          user: mockUserProfile,
          builds: manyBuilds,
        },
      });
      
      const { getByTestId } = renderComponent();
      
      await waitFor(() => {
        expect(getByTestId('user-profile-flatlist')).toBeTruthy();
      });
    });
  });

  describe('Edge Cases', () => {
    it('should handle user profile with null values', async () => {
      const userWithNulls = {
        ...mockUserProfile,
        profilePicture: null,
        totalUpvotes: null,
      };

      getUserBuilds.mockResolvedValue({
        data: {
          user: userWithNulls,
          builds: mockBuilds,
        },
      });
      
      const { getByText } = renderComponent();
      
      await waitFor(() => {
        expect(getByText('0 total upvotes')).toBeTruthy();
        expect(getByText('testuser')).toBeTruthy();
      });
    });

    it('should handle builds with zero vote counts', async () => {
      const buildsWithZeroVotes = mockBuilds.map(build => ({
        ...build,
        voteCount: 0,
      }));

      getUserBuilds.mockResolvedValue({
        data: {
          user: mockUserProfile,
          builds: buildsWithZeroVotes,
        },
      });
      
      const { getAllByText } = renderComponent();
      
      await waitFor(() => {
        expect(getAllByText('↑0')).toHaveLength(2);
      });
    });

    it('should handle navigation when canGoBack returns false', async () => {
      mockNavigation.canGoBack.mockReturnValue(false);
      mockUseBuildLogs.reportUser.mockResolvedValue(true);
      
      const { getByTestId } = renderComponent();
      
      await waitFor(() => {
        expect(getByTestId('report-user-button')).toBeTruthy();
      });
      
      fireEvent.press(getByTestId('report-user-button'));
      fireEvent.press(getByTestId('modal-confirm'));
      
      await waitFor(() => {
        expect(mockUseBuildLogs.reportUser).toHaveBeenCalled();
        expect(mockNavigation.goBack).not.toHaveBeenCalled();
      });
    });
  });
});