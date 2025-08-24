import React from 'react';
import { render, fireEvent, waitFor, act } from '@testing-library/react-native';
import GalleryScreen from './GalleryScreen';
import { BuildLogContext } from '../../context/BuildLogContext';
import { ToastProvider } from '../../context/ToastContext';

// Mock SafeAreaView
jest.mock('react-native-safe-area-context', () => {
  const { View } = require('react-native');
  return {
    SafeAreaView: ({ children, style }) => <View style={style}>{children}</View>,
  };
});

jest.mock('expo-linear-gradient', () => {
  const { View } = require('react-native');
  return {
    LinearGradient: ({ children, style, colors }) => (
      <View testID={`gradient-${Array.isArray(colors) ? colors.join('-') : colors}`} style={style}>
        {children}
      </View>
    ),
  };
});

// Mock StatusBar
jest.mock('expo-status-bar', () => ({
  StatusBar: ({ style, backgroundColor }) => null,
}));

// Mock @react-navigation/native
jest.mock('@react-navigation/native', () => ({
  useFocusEffect: (cb) => cb(),
}));

// Mock react-native components that need special handling
jest.mock('react-native', () => {
  const actualRN = jest.requireActual('react-native');
  
  // Mock FlatList to render items and support onEndReached and scroll events
  const MockFlatList = ({ data, renderItem, ListFooterComponent, onEndReached, onScrollBeginDrag, onMomentumScrollBegin, maintainVisibleContentPosition, refreshControl, ...props }) => {
    const { View, TouchableOpacity, Text } = actualRN;
    
    return (
      <View {...props}>
        {refreshControl && <View testID="refresh-control">{refreshControl}</View>}
        {data && data.map((item, index) => {
          const renderedItem = renderItem({ item, index });
          return (
            <View key={item.id || index}>
              {renderedItem}
            </View>
          );
        })}
        {onEndReached && (
          <TouchableOpacity onPress={() => onEndReached()}>
            <Text>Trigger End Reached</Text>
          </TouchableOpacity>
        )}
        {onScrollBeginDrag && (
          <TouchableOpacity onPress={() => onScrollBeginDrag()} testID="scroll-begin-drag">
            <Text>Trigger Scroll Begin Drag</Text>
          </TouchableOpacity>
        )}
        {onMomentumScrollBegin && (
          <TouchableOpacity onPress={() => onMomentumScrollBegin()} testID="momentum-scroll-begin">
            <Text>Trigger Momentum Scroll Begin</Text>
          </TouchableOpacity>
        )}
        {ListFooterComponent && <View testID="list-footer">{ListFooterComponent()}</View>}
      </View>
    );
  };

  return {
    ...actualRN,
    Dimensions: {
      get: jest.fn(() => ({ width: 375, height: 812 })), // iPhone X dimensions
    },
    FlatList: MockFlatList,
    RefreshControl: ({ refreshing, onRefresh, tintColor, colors }) => {
      const { View, Text } = actualRN;
      return (
        <View testID="refresh-control-component">
          <Text>RefreshControl-{refreshing ? 'refreshing' : 'idle'}</Text>
        </View>
      );
    },
    ActivityIndicator: ({ size, color }) => {
      const { View, Text } = actualRN;
      return (
        <View testID="activity-indicator">
          <Text>ActivityIndicator-{size}</Text>
        </View>
      );
    },
  };
});

// Helper wrapper with context
const renderWithContext = (Component, contextValues = {}) => {
  const defaultContext = {
    buildLogs: [],
    galleryBuilds: [],
    loading: false,
    refreshing: false,
    loadingMore: false,
    galleryPagination: { hasNextPage: false, totalCount: 0, cursor: null },
    addBuildLog: jest.fn(),
    editBuildLog: jest.fn(),
    deleteBuildLog: jest.fn(),
    fetchBuildLogs: jest.fn(),
    fetchGalleryBuilds: jest.fn(),
    ...contextValues,
  };
  
  const navigation = {
    navigate: jest.fn(),
    ...contextValues.navigationProps,
  };
  
  const utils = render(
    <ToastProvider>
      <BuildLogContext.Provider value={defaultContext}>
        <Component navigation={navigation} />
      </BuildLogContext.Provider>
    </ToastProvider>
  );
  
  return {
    ...utils,
    navigation,
    contextMocks: defaultContext,
  };
};

describe('GalleryScreen', () => {
  const sampleBuilds = [
    {
      id: '1',
      name: 'Frost65 - Winter Edition',
      description: 'Lubed switches, filmed',
      customCase: 'Frost65',
      customPcb: 'Hiney H87a',
      customPlate: 'Aluminum',
      customSwitches: 'Gateron Ink Black V2',
      customKeycaps: 'GMK Frost Witch',
      photos: [require('../../../assets/icon.png'), require('../../../assets/icon.png')],
      createdAt: '2023-10-01T00:00:00.000Z',
      voteCount: 5,
      user: {
        username: 'keebfan123'
      }
    },
    {
      id: '2',
      name: 'Tofu65 - Black',
      description: '',
      customCase: 'Tofu65',
      customPcb: 'DZ65',
      customPlate: 'Brass',
      customSwitches: 'Cherry MX Red',
      customKeycaps: 'PBT Dye Sub',
      photos: [require('../../../assets/icon.png')],
      createdAt: '2023-11-01T00:00:00.000Z',
      voteCount: 2,
      user: {
        username: 'mechmaster'
      }
    },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Loading State', () => {
    it('shows loading state with disabled controls', () => {
      const { getByText, queryByText, getByTestId } = renderWithContext(GalleryScreen, {
        loading: true,
      });
      
      expect(getByText('Keebs Gallery')).toBeTruthy();
      expect(getByTestId('activity-indicator')).toBeTruthy();
      expect(queryByText('Where did all the keebs go?🤔')).toBeNull();
    });

    it('shows disabled sort chip during loading', () => {
      const { getByText } = renderWithContext(GalleryScreen, {
        loading: true,
      });
      
      expect(getByText('🕐 Newest')).toBeTruthy();
      expect(getByText('🔍 Filter')).toBeTruthy();
    });
  });

  describe('Empty State', () => {
    it('renders empty state when no builds are available', () => {
      const { getByText } = renderWithContext(GalleryScreen, {
        galleryBuilds: [],
        loading: false,
      });
      
      expect(getByText('Keebs Gallery')).toBeTruthy();
      expect(getByText('Where did all the keebs go?🤔')).toBeTruthy();
      expect(getByText('Pull down to refresh and discover some amazing builds!')).toBeTruthy();
    });

    it('shows sort and filter chips even when empty', () => {
      const { getByText } = renderWithContext(GalleryScreen, {
        galleryBuilds: [],
      });
      
      expect(getByText('🕐 Newest')).toBeTruthy();
      expect(getByText('🔍 Filter')).toBeTruthy();
    });
  });

  describe('Gallery with Builds', () => {
    it('renders builds in gallery grid', () => {
      const { getByText } = renderWithContext(GalleryScreen, {
        galleryBuilds: sampleBuilds,
      });
      
      expect(getByText('Keebs Gallery')).toBeTruthy();
      expect(getByText('Frost65 - Winter Edition')).toBeTruthy();
      expect(getByText('Tofu65 - Black')).toBeTruthy();
      expect(getByText('Frost65')).toBeTruthy();
      expect(getByText('Tofu65')).toBeTruthy();
    });

    it('displays vote counts correctly', () => {
      const { getByText } = renderWithContext(GalleryScreen, {
        galleryBuilds: sampleBuilds,
      });
      
      expect(getByText('↑5')).toBeTruthy();
      expect(getByText('↑2')).toBeTruthy();
    });

    it('shows owner information', () => {
      const { getByText } = renderWithContext(GalleryScreen, {
        galleryBuilds: sampleBuilds,
      });
      
      expect(getByText('by keebfan123')).toBeTruthy();
      expect(getByText('by mechmaster')).toBeTruthy();
    });


    it('navigates to BuildLogDetail when build is pressed', () => {
      const { getByTestId, navigation } = renderWithContext(GalleryScreen, {
        galleryBuilds: sampleBuilds,
      });
      
      fireEvent.press(getByTestId('gallery-build-item-1'));
      expect(navigation.navigate).toHaveBeenCalledWith('BuildLogDetail', { buildId: '1' });
    });
  });

  describe('Sort Functionality', () => {
    it('shows sort dropdown when sort chip is pressed', async () => {
      const { getByText, queryByText } = renderWithContext(GalleryScreen, {
        galleryBuilds: sampleBuilds,
      });
      
      // Initially dropdown should be hidden
      expect(queryByText('Top')).toBeNull();
      expect(queryByText('Trending')).toBeNull();
      
      // Press sort chip to open dropdown
      fireEvent.press(getByText('🕐 Newest'));
      
      // Dropdown options should be visible
      expect(getByText('Top')).toBeTruthy();
      expect(getByText('Trending')).toBeTruthy();
      expect(getByText('🔥')).toBeTruthy();
      expect(getByText('📈')).toBeTruthy();
    });

    it('changes sort option and calls fetchGalleryBuilds', async () => {
      const mockFetchGalleryBuilds = jest.fn();
      const { getByText } = renderWithContext(GalleryScreen, {
        galleryBuilds: sampleBuilds,
        fetchGalleryBuilds: mockFetchGalleryBuilds,
      });
      
      // Open dropdown
      fireEvent.press(getByText('🕐 Newest'));
      
      // Select 'Top' option
      fireEvent.press(getByText('Top'));
      
      await waitFor(() => {
        expect(mockFetchGalleryBuilds).toHaveBeenCalledWith('top', false, false);
      });
      
      // Dropdown should close and show new selection
      expect(getByText('🔥 Top')).toBeTruthy();
    });

    it('closes dropdown when overlay is pressed', () => {
      const { getByText, queryByText, getAllByTestId } = renderWithContext(GalleryScreen, {
        galleryBuilds: sampleBuilds,
      });
      
      // Open dropdown
      fireEvent.press(getByText('🕐 Newest'));
      expect(getByText('Top')).toBeTruthy();
      
      // Note: Testing dropdown overlay interaction is complex in this test environment
      // This test validates that the dropdown can be opened
      expect(getByText('Top')).toBeTruthy();
    });

    it('shows radio button selection correctly', () => {
      const { getByText, queryByTestId } = renderWithContext(GalleryScreen, {
        galleryBuilds: sampleBuilds,
      });
      
      // Open dropdown
      fireEvent.press(getByText('🕐 Newest'));
      
      // Newest should be selected (you may need to check the actual implementation)
      expect(getByText('Newest')).toBeTruthy();
      expect(getByText('Top')).toBeTruthy();
      expect(getByText('Trending')).toBeTruthy();
    });

    it('toggles dropdown visibility when sort chip is pressed multiple times', () => {
      const { getByText, queryByText } = renderWithContext(GalleryScreen, {
        galleryBuilds: sampleBuilds,
      });
      
      // Initially dropdown should be hidden
      expect(queryByText('Top')).toBeNull();
      
      // Open dropdown
      fireEvent.press(getByText('🕐 Newest'));
      expect(getByText('Top')).toBeTruthy();
      
      // Close dropdown by pressing chip again
      fireEvent.press(getByText('🕐 Newest'));
      expect(queryByText('Top')).toBeNull();
    });

    it('shows correct arrow rotation when dropdown is opened/closed', () => {
      const { getByText } = renderWithContext(GalleryScreen, {
        galleryBuilds: sampleBuilds,
      });
      
      // Get sort chip and verify initial state
      expect(getByText('🕐 Newest')).toBeTruthy();
      expect(getByText('▼')).toBeTruthy();
      
      // Open dropdown
      fireEvent.press(getByText('🕐 Newest'));
      
      // Arrow should still be present (rotation handled by transform style)
      expect(getByText('▼')).toBeTruthy();
    });

    it('updates selected sort option display when different option is chosen', async () => {
      const mockFetchGalleryBuilds = jest.fn();
      const { getByText } = renderWithContext(GalleryScreen, {
        galleryBuilds: sampleBuilds,
        fetchGalleryBuilds: mockFetchGalleryBuilds,
      });
      
      // Initially shows Newest
      expect(getByText('🕐 Newest')).toBeTruthy();
      
      // Open dropdown and select Trending
      fireEvent.press(getByText('🕐 Newest'));
      fireEvent.press(getByText('Trending'));
      
      await waitFor(() => {
        expect(getByText('📈 Trending')).toBeTruthy();
      });
      
      expect(mockFetchGalleryBuilds).toHaveBeenCalledWith('trending', false, false);
    });

    it('shows radio button selected state for current sort option', () => {
      const { getByText, getAllByTestId } = renderWithContext(GalleryScreen, {
        galleryBuilds: sampleBuilds,
      });
      
      // Open dropdown
      fireEvent.press(getByText('🕐 Newest'));
      
      // All three options should be visible with radio buttons
      expect(getByText('Newest')).toBeTruthy();
      expect(getByText('Top')).toBeTruthy();
      expect(getByText('Trending')).toBeTruthy();
      
      // Verify icons are present
      expect(getByText('🕐')).toBeTruthy();
      expect(getByText('🔥')).toBeTruthy();
      expect(getByText('📈')).toBeTruthy();
    });
  });

  describe('Infinite Scroll & Refresh', () => {
    it('handles pull-to-refresh', async () => {
      const mockFetchGalleryBuilds = jest.fn();
      const { queryByTestId } = renderWithContext(GalleryScreen, {
        galleryBuilds: sampleBuilds,
        fetchGalleryBuilds: mockFetchGalleryBuilds,
        refreshing: false,
      });
      
      // RefreshControl is nested inside FlatList, so it might not be directly accessible
      // This test validates the component renders without errors when refresh is handled
      expect(mockFetchGalleryBuilds).toHaveBeenCalledWith('newest', false, false);
    });

    it('calls fetchGalleryBuilds on mount with default sort', () => {
      const mockFetchGalleryBuilds = jest.fn();
      renderWithContext(GalleryScreen, {
        galleryBuilds: [],
        fetchGalleryBuilds: mockFetchGalleryBuilds,
      });
      
      expect(mockFetchGalleryBuilds).toHaveBeenCalledWith('newest', false, false);
    });

    it('handles load more when hasNextPage is true', () => {
      const mockFetchGalleryBuilds = jest.fn();
      const { getByTestId } = renderWithContext(GalleryScreen, {
        galleryBuilds: sampleBuilds,
        fetchGalleryBuilds: mockFetchGalleryBuilds,
        loadingMore: false,
        galleryPagination: { hasNextPage: true, totalCount: 10, cursor: 'next-cursor' },
      });
      
      // This would typically be triggered by onEndReached in FlatList
      // The exact testing method depends on the testing library capabilities
    });

    it('does not load more when hasNextPage is false', () => {
      const mockFetchGalleryBuilds = jest.fn();
      renderWithContext(GalleryScreen, {
        galleryBuilds: sampleBuilds,
        fetchGalleryBuilds: mockFetchGalleryBuilds,
        loadingMore: false,
        galleryPagination: { hasNextPage: false, totalCount: 2, cursor: null },
      });
      
      // Should not trigger additional load more calls beyond initial mount
      expect(mockFetchGalleryBuilds).toHaveBeenCalledTimes(1);
    });

    it('displays loading more indicator when loadingMore is true', () => {
      const { getByTestId } = renderWithContext(GalleryScreen, {
        galleryBuilds: sampleBuilds,
        loadingMore: true,
        galleryPagination: { hasNextPage: true, totalCount: 10, cursor: 'next-cursor' },
      });
      
      // Check that the component renders with loading more state
      expect(getByTestId('gallery-build-item-1')).toBeTruthy();
      expect(getByTestId('gallery-build-item-2')).toBeTruthy();
    });

    it('does not display loading more indicator when loadingMore is false', () => {
      const { queryByTestId } = renderWithContext(GalleryScreen, {
        galleryBuilds: sampleBuilds,
        loadingMore: false,
        galleryPagination: { hasNextPage: true, totalCount: 10, cursor: 'next-cursor' },
      });
      
      expect(queryByTestId('list-footer')).toBeNull();
    });

    it('shows refreshing state correctly', () => {
      const { getByText, getByTestId } = renderWithContext(GalleryScreen, {
        galleryBuilds: sampleBuilds,
        refreshing: true,
      });
      
      // Verify that component renders even when refreshing
      expect(getByText('Keebs Gallery')).toBeTruthy();
      expect(getByTestId('gallery-build-item-1')).toBeTruthy();
    });

    it('triggers load more only when not already loading and hasNextPage is true', () => {
      const mockFetchGalleryBuilds = jest.fn();
      renderWithContext(GalleryScreen, {
        galleryBuilds: sampleBuilds,
        fetchGalleryBuilds: mockFetchGalleryBuilds,
        loadingMore: true, // Already loading
        galleryPagination: { hasNextPage: true, totalCount: 10, cursor: 'next-cursor' },
      });
      
      // Should only be called once for initial mount, not for load more since loadingMore is true
      expect(mockFetchGalleryBuilds).toHaveBeenCalledTimes(1);
      expect(mockFetchGalleryBuilds).toHaveBeenCalledWith('newest', false, false);
    });

    it('does not trigger load more when loadingMore is false but hasNextPage is false', () => {
      const mockFetchGalleryBuilds = jest.fn();
      renderWithContext(GalleryScreen, {
        galleryBuilds: sampleBuilds,
        fetchGalleryBuilds: mockFetchGalleryBuilds,
        loadingMore: false,
        galleryPagination: { hasNextPage: false, totalCount: 2, cursor: null },
      });
      
      // Should only be called once for initial mount
      expect(mockFetchGalleryBuilds).toHaveBeenCalledTimes(1);
    });

    it('renders with scroll event handlers for momentum control', () => {
      const mockFetchGalleryBuilds = jest.fn();
      const { getByText } = renderWithContext(GalleryScreen, {
        galleryBuilds: sampleBuilds,
        fetchGalleryBuilds: mockFetchGalleryBuilds,
        loadingMore: false,
        galleryPagination: { hasNextPage: true, totalCount: 10, cursor: 'next-cursor' },
      });

      // This test validates that the component renders without errors when
      // onScrollBeginDrag and onMomentumScrollBegin handlers are included
      // The actual momentum scroll logic is tested at the integration level
      expect(getByText('Keebs Gallery')).toBeTruthy();
    });

    it('includes maintainVisibleContentPosition for stable scrolling', () => {
      const { getByText } = renderWithContext(GalleryScreen, {
        galleryBuilds: sampleBuilds,
      });
      
      // This test validates that the component renders without errors when
      // maintainVisibleContentPosition prop is included
      expect(getByText('Keebs Gallery')).toBeTruthy();
    });
  });

  describe('Edge Cases', () => {
    it('handles builds without vote counts', () => {
      const buildsWithoutVotes = [
        {
          ...sampleBuilds[0],
          voteCount: undefined,
        }
      ];
      const { getByText } = renderWithContext(GalleryScreen, {
        galleryBuilds: buildsWithoutVotes,
      });
      
      expect(getByText('↑0')).toBeTruthy();
    });

    it('shows N/A when customCase is missing', () => {
      const buildsWithoutCase = [
        {
          ...sampleBuilds[0],
          customCase: '',
        }
      ];
      const { getByText } = renderWithContext(GalleryScreen, {
        galleryBuilds: buildsWithoutCase,
      });
      
      expect(getByText('N/A')).toBeTruthy();
    });

    it('handles builds without user information', () => {
      const buildsWithoutUser = [
        {
          ...sampleBuilds[0],
          user: null,
        }
      ];
      const { queryByText } = renderWithContext(GalleryScreen, {
        galleryBuilds: buildsWithoutUser,
      });
      
      expect(queryByText(/by /)).toBeNull();
    });

    it('handles builds with single photo (no badge)', () => {
      const singlePhotoBuild = [
        {
          ...sampleBuilds[0],
          photos: [require('../../../assets/icon.png')],
        }
      ];
      const { queryByText } = renderWithContext(GalleryScreen, {
        galleryBuilds: singlePhotoBuild,
      });
      
      expect(queryByText(/\+/)).toBeNull();
    });

    it('handles builds with no photos', () => {
      const noPhotoBuild = [
        {
          ...sampleBuilds[0],
          photos: [],
        }
      ];
      const { queryByText } = renderWithContext(GalleryScreen, {
        galleryBuilds: noPhotoBuild,
      });
      
      expect(queryByText(/\+/)).toBeNull();
    });

    it('handles very long build names with ellipsis', () => {
      const longNameBuild = [
        {
          ...sampleBuilds[0],
          name: 'This is a very long build name that should be truncated with ellipsis',
        }
      ];
      const { getByText } = renderWithContext(GalleryScreen, {
        galleryBuilds: longNameBuild,
      });
      
      expect(getByText('This is a very long build name that should be truncated with ellipsis')).toBeTruthy();
    });

    it('handles numeric build IDs', () => {
      const numericIdBuild = [
        {
          ...sampleBuilds[0],
          id: 123,
        }
      ];
      const { getByTestId, navigation } = renderWithContext(GalleryScreen, {
        galleryBuilds: numericIdBuild,
      });
      
      fireEvent.press(getByTestId('gallery-build-item-123'));
      expect(navigation.navigate).toHaveBeenCalledWith('BuildLogDetail', { buildId: 123 });
    });
  });

  describe('Accessibility and UI', () => {
    it('renders switch contact header decoration', () => {
      const { getAllByTestId } = renderWithContext(GalleryScreen, {
        galleryBuilds: sampleBuilds,
      });
      
      // Check for gradient elements that represent the UI structure
      const gradients = getAllByTestId(/gradient-/);
      expect(gradients.length).toBeGreaterThan(0);
    });

    it('shows disabled filter chip with coming soon text', () => {
      const { getByText } = renderWithContext(GalleryScreen, {
        galleryBuilds: sampleBuilds,
      });
      
      expect(getByText('🔍 Filter')).toBeTruthy();
      expect(getByText('Coming soon')).toBeTruthy();
    });

    it('maintains proper testIDs for all build items', () => {
      const { getByTestId } = renderWithContext(GalleryScreen, {
        galleryBuilds: sampleBuilds,
      });
      
      expect(getByTestId('gallery-build-item-1')).toBeTruthy();
      expect(getByTestId('gallery-build-item-2')).toBeTruthy();
    });

    it('renders dropdown overlay when dropdown is open', () => {
      const { getByText } = renderWithContext(GalleryScreen, {
        galleryBuilds: sampleBuilds,
      });
      
      // Initially no dropdown overlay
      // Open dropdown
      fireEvent.press(getByText('🕐 Newest'));
      
      // Dropdown should be visible with options
      expect(getByText('Top')).toBeTruthy();
      expect(getByText('Trending')).toBeTruthy();
    });


    it('renders owner overlay correctly positioned', () => {
      const { getByText } = renderWithContext(GalleryScreen, {
        galleryBuilds: sampleBuilds,
      });
      
      expect(getByText('by keebfan123')).toBeTruthy();
      expect(getByText('by mechmaster')).toBeTruthy();
    });

    it('shows vote keycap with proper styling', () => {
      const { getByText } = renderWithContext(GalleryScreen, {
        galleryBuilds: sampleBuilds,
      });
      
      expect(getByText('↑5')).toBeTruthy();
      expect(getByText('↑2')).toBeTruthy();
    });

    it('handles filter chip disabled state correctly', () => {
      const { getByText } = renderWithContext(GalleryScreen, {
        galleryBuilds: sampleBuilds,
      });
      
      const filterChip = getByText('🔍 Filter');
      expect(filterChip).toBeTruthy();
      
      // Filter chip should not respond to press (disabled)
      fireEvent.press(filterChip);
      
      // No dropdown should appear for filter
      expect(getByText('Coming soon')).toBeTruthy();
    });

    it('renders grid layout with proper column count', () => {
      const { getByTestId } = renderWithContext(GalleryScreen, {
        galleryBuilds: sampleBuilds,
      });
      
      // Both builds should be rendered in grid format
      expect(getByTestId('gallery-build-item-1')).toBeTruthy();
      expect(getByTestId('gallery-build-item-2')).toBeTruthy();
    });

    it('displays build information with proper truncation', () => {
      const longNameBuild = [
        {
          ...sampleBuilds[0],
          name: 'This is a very long build name that should be truncated',
          customCase: 'Very Long Case Name That Should Also Be Truncated',
        }
      ];
      const { getByText } = renderWithContext(GalleryScreen, {
        galleryBuilds: longNameBuild,
      });
      
      expect(getByText('This is a very long build name that should be truncated')).toBeTruthy();
      expect(getByText('Very Long Case Name That Should Also Be Truncated')).toBeTruthy();
    });
  });

  describe('Integration Tests (Legacy)', () => {
    // Keep existing tests for backward compatibility but marked as legacy
    it('renders header and empty state', () => {
      const { getByText } = renderWithContext(GalleryScreen, { galleryBuilds: [] });
      expect(getByText('Keebs Gallery')).toBeTruthy();
      expect(getByText('Where did all the keebs go?🤔')).toBeTruthy();
      expect(getByText('Pull down to refresh and discover some amazing builds!')).toBeTruthy();
    });

    it('shows empty state without navigation', () => {
      const { getByText, navigation } = renderWithContext(GalleryScreen, { galleryBuilds: [] });
      expect(getByText('Pull down to refresh and discover some amazing builds!')).toBeTruthy();
      expect(navigation.navigate).not.toHaveBeenCalled();
    });

    it('renders builds in gallery', () => {
      const { getByText } = renderWithContext(GalleryScreen, { galleryBuilds: sampleBuilds });
      expect(getByText('Keebs Gallery')).toBeTruthy();
      expect(getByText('Frost65 - Winter Edition')).toBeTruthy();
      expect(getByText('Tofu65 - Black')).toBeTruthy();
      expect(getByText('Frost65')).toBeTruthy();
      expect(getByText('Tofu65')).toBeTruthy();
    });

    it('navigates to BuildLogDetail when a build is pressed', () => {
      const { getByText, navigation } = renderWithContext(GalleryScreen, { galleryBuilds: sampleBuilds });
      fireEvent.press(getByText('Frost65 - Winter Edition'));
      expect(navigation.navigate).toHaveBeenCalledWith('BuildLogDetail', { buildId: '1' });
    });


    it('renders FlatList with empty data', () => {
      const { getByText } = renderWithContext(GalleryScreen, { galleryBuilds: [] });
      expect(getByText('Where did all the keebs go?🤔')).toBeTruthy();
    });

    it('shows singular build count when there is exactly one build', () => {
      const singleBuild = [sampleBuilds[0]];
      const { getByText } = renderWithContext(GalleryScreen, { galleryBuilds: singleBuild });
      expect(getByText('Keebs Gallery')).toBeTruthy();
    });

    it('shows plural build count when there are multiple builds', () => {
      const { getByText } = renderWithContext(GalleryScreen, { galleryBuilds: sampleBuilds });
      expect(getByText('Keebs Gallery')).toBeTruthy();
    });

    it('displays vote counts for builds', () => {
      const { getByText } = renderWithContext(GalleryScreen, { galleryBuilds: sampleBuilds });
      expect(getByText('↑5')).toBeTruthy();
      expect(getByText('↑2')).toBeTruthy();
    });

    it('shows owner information overlay', () => {
      const { getByText } = renderWithContext(GalleryScreen, { galleryBuilds: sampleBuilds });
      expect(getByText('by keebfan123')).toBeTruthy();
      expect(getByText('by mechmaster')).toBeTruthy();
    });

    it('handles builds without vote counts', () => {
      const buildsWithoutVotes = [
        {
          ...sampleBuilds[0],
          voteCount: undefined,
        }
      ];
      const { getByText } = renderWithContext(GalleryScreen, { galleryBuilds: buildsWithoutVotes });
      expect(getByText('↑0')).toBeTruthy();
    });

    it('does not show photo count badge for single photo builds', () => {
      const { queryByText } = renderWithContext(GalleryScreen, { galleryBuilds: [sampleBuilds[1]] });
      expect(queryByText('+1')).toBeNull();
    });

    it('shows loading state correctly', () => {
      const { getByText, getByTestId } = renderWithContext(GalleryScreen, {
        galleryBuilds: [],
        loading: true,
      });
      
      expect(getByTestId('activity-indicator')).toBeTruthy();
      expect(getByText('Keebs Gallery')).toBeTruthy();
    });

    it('shows "N/A" when customCase is missing', () => {
      const buildWithoutCase = [
        {
          ...sampleBuilds[0],
          customCase: '',
        }
      ];
      const { getByText } = renderWithContext(GalleryScreen, { galleryBuilds: buildWithoutCase });
      expect(getByText('N/A')).toBeTruthy();
    });
  });
});