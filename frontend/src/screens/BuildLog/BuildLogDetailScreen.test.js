import React from 'react';
import { render, fireEvent, act } from '@testing-library/react-native';
import BuildLogDetailScreen from './BuildLogDetailScreen';
import { BuildLogContext } from '../../context/BuildLogContext';
import { ToastProvider } from '../../context/ToastContext';

// Mock ActivityIndicator
jest.mock('react-native', () => {
  const RN = jest.requireActual('react-native');
  const { Text } = RN;
  return {
    ...RN,
    ActivityIndicator: ({ size, testID }) => <Text testID={testID || 'activity-indicator'}>ActivityIndicator-{size}</Text>,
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

jest.mock('@expo/vector-icons', () => {
  const { Text } = require('react-native');
  return {
    Ionicons: ({ name }) => <Text>{name}</Text>,
  };
});

jest.mock('@react-navigation/native', () => {
  return {
    useFocusEffect: (cb) => cb(),
  };
});

const sampleBuilds = [
  {
    id: '1',
    name: 'Frost65 – Winter Edition',
    description: 'Lubed switches, filmed',
    customCase: 'Frost65',
    customPcb: 'Hiney H87a',
    customPlate: 'Aluminum',
    customSwitches: 'Gateron Ink Black V2',
    customKeycaps: 'GMK Frost Witch',
    photos: ['photo1.jpg'],
    createdAt: '2023-10-01T12:00:00Z',
  },
];

const renderWithContext = (ui, { buildLogs = sampleBuilds, navigationProps = {}, routeProps = {}, contextProps = {} } = {}) => {
  const navigation = {
    navigate: jest.fn(),
    setParams: jest.fn(),
    canGoBack: jest.fn(() => true),
    popToTop: jest.fn(),
    ...navigationProps,
  };
  const route = { params: { buildId: '1', ...routeProps.params }, ...routeProps };
  const Providers = ({ children }) => (
    <ToastProvider>
      <BuildLogContext.Provider value={{ 
        buildLogs, 
        galleryBuilds: [],
        loading: false,
        addBuildLog: jest.fn(),
        editBuildLog: jest.fn(),
        deleteBuildLog: jest.fn(),
        fetchBuildLogs: jest.fn(),
        fetchGalleryBuilds: jest.fn(),
        ...contextProps
      }}>
        {children}
      </BuildLogContext.Provider>
    </ToastProvider>
  );
  return {
    ...render(ui({ navigation, route }), { wrapper: Providers }),
    navigation,
    route,
  };
};

describe('BuildLogDetailScreen – integration', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });
  afterAll(() => {
    jest.useRealTimers();
  });

  it('renders build details', () => {
    const { getByText } = renderWithContext((p) => <BuildLogDetailScreen {...p} />);
    expect(getByText('Frost65 – Winter Edition')).toBeTruthy();
    expect(getByText('Frost65')).toBeTruthy();
    expect(getByText('Gateron Ink Black V2')).toBeTruthy();
    expect(getByText('GMK Frost Witch')).toBeTruthy();
    expect(getByText('Lubed switches, filmed')).toBeTruthy();
  });

  it('navigates to edit screen', () => {
    const { getByText, navigation } = renderWithContext((p) => <BuildLogDetailScreen {...p} />);
    fireEvent.press(getByText('Edit'));
    expect(navigation.navigate).toHaveBeenCalledWith('BuildLogEdit', { buildId: '1' });
  });

  it('navigates to share screen', () => {
    const { getByText, navigation } = renderWithContext((p) => <BuildLogDetailScreen {...p} />);
    fireEvent.press(getByText('Share'));
    expect(navigation.navigate).toHaveBeenCalledWith('ShareToReddit', { buildId: '1' });
  });

  it('shows and hides delete modal', () => {
    const { getAllByText, getByText, queryByText } = renderWithContext((p) => <BuildLogDetailScreen {...p} />);
    
    // Press the first Delete button (main UI button)
    fireEvent.press(getAllByText('Delete')[0]);
    expect(getByText('Delete Build')).toBeTruthy();
    
    // Press Cancel button
    fireEvent.press(getByText('Cancel'));
    // Wait for modal to close (next tick)
    act(() => {
      jest.runOnlyPendingTimers();
    });
    // Check that the modal content is no longer visible by looking for the confirmation message
    expect(queryByText('Are you sure you want to delete')).toBeNull();
  });


  it('shows build not found message', () => {
    const { getByText } = renderWithContext(
      (p) => <BuildLogDetailScreen {...p} />,
      { buildLogs: [], routeProps: { params: { buildId: 'nonexistent' } } }
    );
    expect(getByText('Build not found.')).toBeTruthy();
  });

  it('shows success toast from route params', () => {
    const mockNavigation = {
      navigate: jest.fn(),
      setParams: jest.fn(),
      canGoBack: jest.fn(() => true),
      popToTop: jest.fn(),
    };
    
    renderWithContext(
      (p) => <BuildLogDetailScreen {...p} />,
      { 
        buildLogs: sampleBuilds, 
        navigationProps: mockNavigation,
        routeProps: { params: { buildId: '1', success: 'added' } }
      }
    );
    
    expect(mockNavigation.setParams).toHaveBeenCalledWith({ buildId: '1', success: undefined });
  });

  it('formats date correctly', () => {
    const { getByText } = renderWithContext((p) => <BuildLogDetailScreen {...p} />);
    expect(getByText('October 1, 2023')).toBeTruthy();
  });

  it('shows N/A for missing specifications', () => {
    const buildWithMissingSpecs = {
      ...sampleBuilds[0],
      customPlate: null,
      customSwitches: undefined,
    };
    
    const { getAllByText } = renderWithContext(
      (p) => <BuildLogDetailScreen {...p} />,
      { buildLogs: [buildWithMissingSpecs] }
    );
    
    expect(getAllByText('N/A').length).toBeGreaterThan(0);
  });

  it('conditionally renders notes section', () => {
    const buildWithoutDescription = {
      ...sampleBuilds[0],
      description: null,
    };
    
    const { queryByText } = renderWithContext(
      (p) => <BuildLogDetailScreen {...p} />,
      { buildLogs: [buildWithoutDescription] }
    );
    
    expect(queryByText('Notes & Modifications')).toBeNull();
  });

  it('confirms delete and navigates', async () => {
    const mockDeleteBuildLog = jest.fn().mockResolvedValue();
    const mockNavigation = {
      navigate: jest.fn(),
      setParams: jest.fn(),
      canGoBack: jest.fn(() => true),
      popToTop: jest.fn(),
    };
    
    const { getAllByText, getByText } = renderWithContext(
      (p) => <BuildLogDetailScreen {...p} />,
      { 
        buildLogs: sampleBuilds,
        navigationProps: mockNavigation,
        contextProps: { deleteBuildLog: mockDeleteBuildLog }
      }
    );
    
    // Open delete modal
    fireEvent.press(getAllByText('Delete')[0]);
    
    // Confirm delete
    await act(async () => {
      fireEvent.press(getAllByText('Delete')[1]); // Second Delete button (confirm)
    });
    
    expect(mockDeleteBuildLog).toHaveBeenCalledWith('1');
    expect(mockNavigation.popToTop).toHaveBeenCalled();
  });

  it('displays gallery build without action buttons', () => {
    const galleryBuild = {
      id: '2',
      name: 'Someone Elses Build',
      description: 'Another users build',
      customCase: 'Different Case',
      customPcb: 'Different PCB',
      customPlate: 'Different Plate',
      customSwitches: 'Different Switches',
      customKeycaps: 'Different Keycaps',
      photos: ['photo2.jpg'],
      createdAt: '2023-10-02T12:00:00Z',
    };

    const { getByText, queryByTestId } = renderWithContext(
      (p) => <BuildLogDetailScreen {...p} />,
      { 
        buildLogs: [], // Empty user builds
        routeProps: { params: { buildId: '2' } },
        contextProps: { galleryBuilds: [galleryBuild] }
      }
    );
    
    // Should show build details
    expect(getByText('Someone Elses Build')).toBeTruthy();
    expect(getByText('Different Case')).toBeTruthy();
    
    // Should NOT show action buttons (using testIDs)
    expect(queryByTestId('edit-build-button')).toBeNull();
    expect(queryByTestId('share-to-reddit-button')).toBeNull();
    expect(queryByTestId('delete-build-button')).toBeNull();
  });

  it('displays own build with action buttons', () => {
    const { getByText, getByTestId } = renderWithContext((p) => <BuildLogDetailScreen {...p} />);
    
    // Should show build details
    expect(getByText('Frost65 – Winter Edition')).toBeTruthy();
    
    // Should show action buttons for own build (using testIDs)
    expect(getByTestId('edit-build-button')).toBeTruthy();
    expect(getByTestId('share-to-reddit-button')).toBeTruthy();
    expect(getByTestId('delete-build-button')).toBeTruthy();
  });

}); 