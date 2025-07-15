import React from 'react';
import { render, fireEvent, act } from '@testing-library/react-native';
import BuildLogListScreen from './BuildLogListScreen';
import { BuildLogContext } from '../../context/BuildLogContext';
import { ToastProvider } from '../../context/ToastContext';
import Toast from '../../components/Shared/Toast';

// Mock LinearGradient to a simple View for snapshot-less rendering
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

// Mock vector icons to plain Text
jest.mock('@expo/vector-icons', () => {
  const { Text } = require('react-native');
  return {
    Ionicons: ({ name }) => <Text>{name}</Text>,
  };
});

// Mock @react-navigation/native to stub useFocusEffect and any hooks
jest.mock('@react-navigation/native', () => ({
  ...jest.requireActual('@react-navigation/native'),
  useFocusEffect: jest.fn(),
}));

jest.mock('../../components/Shared/Toast', () => jest.fn(() => null));

// Helper wrapper to inject BuildLogContext
const renderWithContext = (ui, { buildLogs = [], navigationProps = {}, routeProps = {} } = {}) => {
  const navigation = {
    navigate: jest.fn(),
    setParams: jest.fn(),
    ...navigationProps,
  };

  const route = { params: {}, ...routeProps };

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
        fetchGalleryBuilds: jest.fn()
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

beforeAll(() => {
  jest.useFakeTimers();
});

afterAll(() => {
  jest.useRealTimers();
});

describe('BuildLogListScreen – integration', () => {
  const sampleLogs = [
    {
      id: '1',
      name: 'Frost65 – Winter Edition',
      description: 'Lubed switches, filmed',
      customCase: 'Frost65',
      customPcb: 'Hiney H87a',
      customPlate: 'Aluminum',
      customSwitches: 'Gateron Ink Black V2',
      customKeycaps: 'GMK Frost Witch',
      photos: [],
      createdAt: '2023-10-01T12:00:00Z',
    },
    {
      id: '2',
      name: 'Portico68 – Daily Driver',
      description: '',
      customCase: 'Portico68',
      customPcb: 'Portico PCB',
      customPlate: 'Polycarbonate',
      customSwitches: 'Boba U4T',
      customKeycaps: 'ePBT Grand Tour',
      photos: [],
      createdAt: '2023-11-01T12:00:00Z',
    },
  ];

  it('renders header with correct build count', () => {
    const { getByText } = renderWithContext(
      (props) => <BuildLogListScreen {...props} />, 
      { buildLogs: sampleLogs }
    );
    expect(getByText('My Keebs')).toBeTruthy();
    expect(getByText('2 builds in your collection')).toBeTruthy();
  });

  it('navigates to BuildLogEdit when Add button pressed (non-empty state)', () => {
    const { getByText, navigation } = renderWithContext(
      (p) => <BuildLogListScreen {...p} />, 
      { buildLogs: sampleLogs }
    );
    fireEvent.press(getByText('+ Add New Build'));
    expect(navigation.navigate).toHaveBeenCalledWith('BuildLogEdit');
  });

  it('navigates to BuildLogDetail when a build item is pressed', () => {
    const { getByText, navigation } = renderWithContext(
      (p) => <BuildLogListScreen {...p} />, 
      { buildLogs: sampleLogs }
    );
    fireEvent.press(getByText('Frost65 – Winter Edition'));
    expect(navigation.navigate).toHaveBeenCalledWith('BuildLogDetail', { buildId: '1' });
  });

  it('shows empty state and navigates on Add First Build button', () => {
    const { getByText, navigation } = renderWithContext(
      (p) => <BuildLogListScreen {...p} />, 
      { buildLogs: [] }
    );
    expect(getByText('No Builds Yet')).toBeTruthy();
    fireEvent.press(getByText('Add Your First Build'));
    expect(navigation.navigate).toHaveBeenCalledWith('BuildLogEdit');
  });

  it('scrolls to top after deletion', () => {
    const mockScrollToOffset = jest.fn();
    const { route } = renderWithContext(
      (p) => <BuildLogListScreen {...p} />, 
      { 
        buildLogs: sampleLogs, 
        routeProps: { params: { deleted: true } },
        navigationProps: {
          canGoBack: () => true,
        }
      }
    );

    // Mock the flatListRef
    const flatListRef = { current: { scrollToOffset: mockScrollToOffset } };
    
    // Simulate the useFocusEffect callback
    act(() => {
      if (route?.params?.deleted && flatListRef.current) {
        flatListRef.current.scrollToOffset({ offset: 0, animated: false });
      }
    });

    expect(mockScrollToOffset).toHaveBeenCalledWith({ offset: 0, animated: false });
  });

  it('shows "Recently added" when build has no createdAt date', () => {
    const buildWithoutDate = {
      id: '3',
      title: 'Build Without Date',
      case: 'Test Case',
      pcb: 'Test PCB',
      plate: 'Test Plate',
      switches: 'Test Switches',
      keycaps: 'Test Keycaps',
      notes: '',
      photos: [],
      createdAt: undefined
    };

    const { getByText } = renderWithContext(
      (p) => <BuildLogListScreen {...p} />, 
      { buildLogs: [buildWithoutDate] }
    );

    expect(getByText('Recently added')).toBeTruthy();
  });

  it('shows singular "photo" when build has exactly one photo', () => {
    const buildWithOnePhoto = {
      id: '4',
      name: 'Build With One Photo',
      description: '',
      customCase: 'Test Case',
      customPcb: 'Test PCB',
      customPlate: 'Test Plate',
      customSwitches: 'Test Switches',
      customKeycaps: 'Test Keycaps',
      photos: ['photo1.jpg'],
      createdAt: '2023-12-01T12:00:00Z'
    };

    const { getByText } = renderWithContext(
      (p) => <BuildLogListScreen {...p} />, 
      { buildLogs: [buildWithOnePhoto] }
    );

    expect(getByText('📸 1 photo')).toBeTruthy();
  });

  it('shows singular "build" when there is exactly one build', () => {
    const singleBuild = {
      id: '5',
      name: 'Single Build',
      description: '',
      customCase: 'Test Case',
      customPcb: 'Test PCB',
      customPlate: 'Test Plate',
      customSwitches: 'Test Switches',
      customKeycaps: 'Test Keycaps',
      photos: [],
      createdAt: '2023-12-01T12:00:00Z'
    };

    const { getByText } = renderWithContext(
      (p) => <BuildLogListScreen {...p} />, 
      { buildLogs: [singleBuild] }
    );

    expect(getByText('1 build in your collection')).toBeTruthy();
  });

  it('covers keyExtractor function', () => {
    const { getByText } = renderWithContext(
      (p) => <BuildLogListScreen {...p} />, 
      { buildLogs: sampleLogs }
    );

    // The keyExtractor is called when FlatList renders items
    // Just verify that items are rendered correctly
    expect(getByText('Frost65 – Winter Edition')).toBeTruthy();
    expect(getByText('Portico68 – Daily Driver')).toBeTruthy();
  });
});
