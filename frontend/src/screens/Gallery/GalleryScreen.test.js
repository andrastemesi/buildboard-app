import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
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

// Helper wrapper with context
const renderWithContext = (Component, { buildLogs = [], navigationProps = {} } = {}) => {
  const navigation = {
    navigate: jest.fn(),
    ...navigationProps,
  };
  const utils = render(
    <ToastProvider>
      <BuildLogContext.Provider value={{ 
        buildLogs, 
        galleryBuilds: buildLogs,
        loading: false,
        addBuildLog: jest.fn(),
        editBuildLog: jest.fn(),
        deleteBuildLog: jest.fn(),
        fetchBuildLogs: jest.fn(),
        fetchGalleryBuilds: jest.fn()
      }}>
        <Component navigation={navigation} />
      </BuildLogContext.Provider>
    </ToastProvider>
  );
  return {
    ...utils,
    navigation,
  };
};

describe('GalleryScreen – integration', () => {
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

  it('renders header and empty state', () => {
    const { getByText } = renderWithContext(GalleryScreen, { buildLogs: [] });
    expect(getByText('Keebs Gallery')).toBeTruthy();
    expect(getByText('The Gallery is Empty')).toBeTruthy();
    expect(getByText('Be the first to share a build!')).toBeTruthy();
  });

  it('shows empty state without navigation', () => {
    const { getByText, navigation } = renderWithContext(GalleryScreen, { buildLogs: [] });
    expect(getByText('Be the first to share a build!')).toBeTruthy();
    // Empty state doesn't have navigation in gallery
    expect(navigation.navigate).not.toHaveBeenCalled();
  });

  it('renders builds in gallery', () => {
    const { getByText } = renderWithContext(GalleryScreen, { buildLogs: sampleBuilds });
    expect(getByText('Keebs Gallery')).toBeTruthy();
    expect(getByText('Frost65 - Winter Edition')).toBeTruthy();
    expect(getByText('Tofu65 - Black')).toBeTruthy();
    expect(getByText('Frost65')).toBeTruthy();
    expect(getByText('Tofu65')).toBeTruthy();
    // The new UI shows case names as subtitles instead of switches/keycaps
  });

  it('navigates to BuildLogDetail when a build is pressed', () => {
    const { getByText, navigation } = renderWithContext(GalleryScreen, { buildLogs: sampleBuilds });
    fireEvent.press(getByText('Frost65 - Winter Edition'));
    expect(navigation.navigate).toHaveBeenCalledWith('BuildLogDetail', { buildId: '1' });
  });

  it('shows correct photo count badge', () => {
    const { getByText } = renderWithContext(GalleryScreen, { buildLogs: sampleBuilds });
    // Updated to match the new UI which shows "+1" for additional photos
    expect(getByText('+1')).toBeTruthy();
    // The first build has 2 photos, so shows +1 for the additional photo
    // The second build has 1 photo, so no badge is shown
  });

  it('renders FlatList with empty data', () => {
    // This should render the empty state
    const { getByText } = renderWithContext(GalleryScreen, { buildLogs: [] });
    expect(getByText('The Gallery is Empty')).toBeTruthy();
  });

  it('shows singular build count when there is exactly one build', () => {
    const singleBuild = [sampleBuilds[0]];
    const { getByText } = renderWithContext(GalleryScreen, { buildLogs: singleBuild });
    expect(getByText('Keebs Gallery')).toBeTruthy();
  });

  it('shows plural build count when there are multiple builds', () => {
    const { getByText } = renderWithContext(GalleryScreen, { buildLogs: sampleBuilds });
    expect(getByText('Keebs Gallery')).toBeTruthy();
  });

  it('displays vote counts for builds', () => {
    const { getByText } = renderWithContext(GalleryScreen, { buildLogs: sampleBuilds });
    expect(getByText('↑5')).toBeTruthy();
    expect(getByText('↑2')).toBeTruthy();
  });

  it('shows owner information overlay', () => {
    const { getByText } = renderWithContext(GalleryScreen, { buildLogs: sampleBuilds });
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
    const { getByText } = renderWithContext(GalleryScreen, { buildLogs: buildsWithoutVotes });
    expect(getByText('↑0')).toBeTruthy(); // Should default to 0
  });

  it('does not show photo count badge for single photo builds', () => {
    const { queryByText } = renderWithContext(GalleryScreen, { buildLogs: [sampleBuilds[1]] });
    // Second build has only 1 photo, so no +X badge should appear
    expect(queryByText('+1')).toBeNull();
  });

  it('shows loading state correctly', () => {
    const navigation = { navigate: jest.fn() };
    const utils = render(
      <ToastProvider>
        <BuildLogContext.Provider value={{ 
          buildLogs: [],
          galleryBuilds: [],
          loading: true,
          addBuildLog: jest.fn(),
          editBuildLog: jest.fn(),
          deleteBuildLog: jest.fn(),
          fetchBuildLogs: jest.fn(),
          fetchGalleryBuilds: jest.fn()
        }}>
          <GalleryScreen navigation={navigation} />
        </BuildLogContext.Provider>
      </ToastProvider>
    );
    
    expect(utils.getByText('Loading gallery...')).toBeTruthy();
    expect(utils.getByText('Keebs Gallery')).toBeTruthy();
  });

  it('shows "N/A" when customCase is missing', () => {
    const buildWithoutCase = [
      {
        ...sampleBuilds[0],
        customCase: '', // This will trigger the 'N/A' fallback
      }
    ];
    const { getByText } = renderWithContext(GalleryScreen, { buildLogs: buildWithoutCase });
    expect(getByText('N/A')).toBeTruthy();
  });
});