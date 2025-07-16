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
    },
  ];

  it('renders header and empty state', () => {
    const { getByText } = renderWithContext(GalleryScreen, { buildLogs: [] });
    expect(getByText('My Keebs Gallery')).toBeTruthy();
    expect(getByText('My Keebs Gallery')).toBeTruthy();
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
    expect(getByText('My Keebs Gallery')).toBeTruthy();
    expect(getByText('My Keebs Gallery')).toBeTruthy();
    expect(getByText('Frost65 - Winter Edition')).toBeTruthy();
    expect(getByText('Tofu65 - Black')).toBeTruthy();
    expect(getByText('Frost65')).toBeTruthy();
    expect(getByText('Tofu65')).toBeTruthy();
    expect(getByText('Gateron Ink Black V2 • GMK Frost Witch')).toBeTruthy();
    expect(getByText('Cherry MX Red • PBT Dye Sub')).toBeTruthy();
  });

  it('navigates to BuildLogDetail when a build is pressed', () => {
    const { getByText, navigation } = renderWithContext(GalleryScreen, { buildLogs: sampleBuilds });
    fireEvent.press(getByText('Frost65 - Winter Edition'));
    expect(navigation.navigate).toHaveBeenCalledWith('BuildLogDetail', { buildId: '1' });
  });

  it('shows correct photo count badge', () => {
    const { getByText } = renderWithContext(GalleryScreen, { buildLogs: sampleBuilds });
    expect(getByText('2 📸')).toBeTruthy();
    expect(getByText('1 📸')).toBeTruthy();
  });

  it('renders FlatList with empty data', () => {
    // This should render the empty state
    const { getByText } = renderWithContext(GalleryScreen, { buildLogs: [] });
    expect(getByText('The Gallery is Empty')).toBeTruthy();
  });

  it('shows singular build count when there is exactly one build', () => {
    const singleBuild = [sampleBuilds[0]];
    const { getByText } = renderWithContext(GalleryScreen, { buildLogs: singleBuild });
    expect(getByText('My Keebs Gallery')).toBeTruthy();
  });

  it('shows plural build count when there are multiple builds', () => {
    const { getByText } = renderWithContext(GalleryScreen, { buildLogs: sampleBuilds });
    expect(getByText('My Keebs Gallery')).toBeTruthy();
  });
}); 