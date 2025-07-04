import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import GalleryScreen from './GalleryScreen';
import { BuildLogContext } from '../../context/BuildLogContext';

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

// Helper wrapper with context
const renderWithContext = (Component, { buildLogs = [], navigationProps = {} } = {}) => {
  const navigation = {
    navigate: jest.fn(),
    ...navigationProps,
  };
  const utils = render(
    <BuildLogContext.Provider value={{ buildLogs }}>
      <Component navigation={navigation} />
    </BuildLogContext.Provider>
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
      title: 'Frost65 - Winter Edition',
      case: 'Frost65',
      pcb: 'Hiney H87a',
      plate: 'Aluminum',
      switches: 'Gateron Ink Black V2',
      keycaps: 'GMK Frost Witch',
      notes: 'Lubed switches, filmed',
      photos: [require('../../../assets/icon.png'), require('../../../assets/icon.png')],
      createdAt: '2023-10-01T00:00:00.000Z',
    },
    {
      id: '2',
      title: 'Tofu65 - Black',
      case: 'Tofu65',
      pcb: 'DZ65',
      plate: 'Brass',
      switches: 'Cherry MX Red',
      keycaps: 'PBT Dye Sub',
      notes: '',
      photos: [require('../../../assets/icon.png')],
      createdAt: '2023-11-01T00:00:00.000Z',
    },
  ];

  it('renders header and empty state', () => {
    const { getByText } = renderWithContext(GalleryScreen, { buildLogs: [] });
    expect(getByText('My Keebs Gallery')).toBeTruthy();
    expect(getByText('0 builds in your collection')).toBeTruthy();
    expect(getByText('No Builds Yet')).toBeTruthy();
    expect(getByText('Add Your First Build')).toBeTruthy();
  });

  it('navigates to BuildLogEdit from empty state', () => {
    const { getByText, navigation } = renderWithContext(GalleryScreen, { buildLogs: [] });
    fireEvent.press(getByText('Add Your First Build'));
    expect(navigation.navigate).toHaveBeenCalledWith('BuildLogEdit');
  });

  it('renders builds in gallery', () => {
    const { getByText } = renderWithContext(GalleryScreen, { buildLogs: sampleBuilds });
    expect(getByText('My Keebs Gallery')).toBeTruthy();
    expect(getByText('2 builds in your collection')).toBeTruthy();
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
    expect(getByText('No Builds Yet')).toBeTruthy();
  });

  it('shows singular build count when there is exactly one build', () => {
    const singleBuild = [sampleBuilds[0]];
    const { getByText } = renderWithContext(GalleryScreen, { buildLogs: singleBuild });
    expect(getByText('1 build in your collection')).toBeTruthy();
  });

  it('shows plural build count when there are multiple builds', () => {
    const { getByText } = renderWithContext(GalleryScreen, { buildLogs: sampleBuilds });
    expect(getByText('2 builds in your collection')).toBeTruthy();
  });
}); 