import React from 'react';
import { render, fireEvent, act } from '@testing-library/react-native';
import BuildLogDetailScreen from './BuildLogDetailScreen';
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
    title: 'Frost65 – Winter Edition',
    case: 'Frost65',
    pcb: 'Hiney H87a',
    plate: 'Aluminum',
    switches: 'Gateron Ink Black V2',
    keycaps: 'GMK Frost Witch',
    notes: 'Lubed switches, filmed',
    photos: ['photo1.jpg'],
    createdAt: '2023-10-01T12:00:00Z',
  },
];

const renderWithContext = (ui, { buildLogs = sampleBuilds, navigationProps = {}, routeProps = {} } = {}) => {
  const setBuildLogs = jest.fn();
  const navigation = {
    navigate: jest.fn(),
    setParams: jest.fn(),
    canGoBack: jest.fn(() => true),
    popToTop: jest.fn(),
    ...navigationProps,
  };
  const route = { params: { buildId: '1', ...routeProps }, ...routeProps };
  const Providers = ({ children }) => (
    <BuildLogContext.Provider value={{ buildLogs, setBuildLogs }}>
      {children}
    </BuildLogContext.Provider>
  );
  return {
    ...render(ui({ navigation, route }), { wrapper: Providers }),
    navigation,
    route,
    setBuildLogs,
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

  it('confirms delete and navigates', () => {
    const { getAllByText, setBuildLogs, navigation } = renderWithContext((p) => <BuildLogDetailScreen {...p} />);
    
    // Press the first Delete button (main UI button)
    fireEvent.press(getAllByText('Delete')[0]);
    // Press the second Delete button (modal confirm button)
    fireEvent.press(getAllByText('Delete')[1]);
    
    expect(setBuildLogs).toHaveBeenCalled();
    expect(navigation.popToTop).toHaveBeenCalled();
  });

  it('shows build not found fallback', () => {
    const { getByText } = renderWithContext((p) => <BuildLogDetailScreen {...p} />, {
      buildLogs: [],
      routeProps: { buildId: 'notfound' },
    });
    expect(getByText('Build not found.')).toBeTruthy();
  });

  it('shows success toast for added', () => {
    const { getByText, queryByText } = renderWithContext(
      (p) => <BuildLogDetailScreen {...p} />,
      { routeProps: { params: { buildId: '1', success: 'added' } } }
    );
    // Toast should be visible initially
    expect(getByText('Build added successfully!')).toBeTruthy();
    // Advance timers to hide toast (2200ms + 350ms)
    act(() => {
      jest.advanceTimersByTime(2550);
    });
    expect(queryByText('Build added successfully!')).toBeNull();
  });

  it('shows success toast for updated', () => {
    const { getByText, queryByText } = renderWithContext(
      (p) => <BuildLogDetailScreen {...p} />,
      { routeProps: { params: { buildId: '1', success: 'updated' } } }
    );
    // Toast should be visible initially
    expect(getByText('Build updated successfully!')).toBeTruthy();
    // Advance timers to hide toast (2200ms + 350ms)
    act(() => {
      jest.advanceTimersByTime(2550);
    });
    expect(queryByText('Build updated successfully!')).toBeNull();
  });
}); 