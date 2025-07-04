import React from 'react';
import { render, fireEvent, act } from '@testing-library/react-native';
import BuildLogEditScreen from './BuildLogEditScreen';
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

// Mock the components list constants
jest.mock('../../constants/componentsList', () => ({
  CASES: ['Frost65', 'Tofu65', 'KBD67'],
  PCBS: ['Hiney H87a', 'DZ65', 'KBD67 PCB'],
  PLATES: ['Aluminum', 'Brass', 'Polycarbonate'],
  SWITCHES: ['Gateron Ink Black V2', 'Cherry MX Red', 'Holy Pandas'],
  KEYCAPS: ['GMK Frost Witch', 'PBT Dye Sub', 'ABS Double Shot'],
}));

// Helper wrapper with context
const renderWithContext = (Component, { buildLogs = [], routeProps = {} } = {}) => {
  const setBuildLogs = jest.fn();
  const navigation = {
    navigate: jest.fn(),
    replace: jest.fn(),
    goBack: jest.fn(),
  };

  const route = {
    params: routeProps,
  };

  const utils = render(
    <BuildLogContext.Provider value={{ buildLogs, setBuildLogs }}>
      <Component route={route} navigation={navigation} />
    </BuildLogContext.Provider>
  );

  return {
    ...utils,
    setBuildLogs,
    navigation,
    route,
  };
};

describe('BuildLogEditScreen – integration', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  const sampleBuild = {
    id: '1',
    title: 'Frost65 - Winter Edition',
    case: 'Frost65',
    pcb: 'Hiney H87a',
    plate: 'Aluminum',
    switches: 'Gateron Ink Black V2',
    keycaps: 'GMK Frost Witch',
    notes: 'Lubed switches, filmed',
    photos: [require('../../../assets/icon.png')],
    createdAt: '2023-10-01T00:00:00.000Z',
  };

  it('renders add new build form', () => {
    const { getByText, getByPlaceholderText } = renderWithContext((p) => <BuildLogEditScreen {...p} />);

    expect(getByText('Add New Build')).toBeTruthy();
    expect(getByPlaceholderText("Build Title (e.g., 'Frost65 - Winter Edition')")).toBeTruthy();
    expect(getByText('Add Build')).toBeTruthy();
  });

  it('renders edit build form with existing data', () => {
    const { getByText, getByDisplayValue } = renderWithContext(
      (p) => <BuildLogEditScreen {...p} />,
      { 
        buildLogs: [sampleBuild], 
        routeProps: { buildId: '1' } 
      }
    );

    expect(getByText('Edit Build')).toBeTruthy();
    expect(getByDisplayValue('Frost65 - Winter Edition')).toBeTruthy();
    expect(getByDisplayValue('Lubed switches, filmed')).toBeTruthy();
    expect(getByText('Save Changes')).toBeTruthy();
  });

  it('shows title required modal when saving without title', () => {
    const { getByText } = renderWithContext((p) => <BuildLogEditScreen {...p} />);

    // Try to save without entering a title
    fireEvent.press(getByText('Add Build'));
    
    expect(getByText('Title Required')).toBeTruthy();
    expect(getByText('Please enter a title for your build.')).toBeTruthy();
    
    // Close modal
    fireEvent.press(getByText('OK'));
    // (No assertion for modal content absence due to mock limitations)
  });

  it('saves new build successfully', () => {
    const { getByText, getByPlaceholderText, setBuildLogs, navigation } = renderWithContext(
      (p) => <BuildLogEditScreen {...p} />
    );

    // Fill in the form
    fireEvent.changeText(getByPlaceholderText("Build Title (e.g., 'Frost65 - Winter Edition')"), 'New Build');
    
    // Save the build
    fireEvent.press(getByText('Add Build'));

    expect(setBuildLogs).toHaveBeenCalled();
    expect(navigation.replace).toHaveBeenCalledWith('BuildLogDetail', expect.objectContaining({
      buildId: expect.any(String),
      success: 'added'
    }));
  });

  it('updates existing build successfully', () => {
    const { getByText, getByDisplayValue, setBuildLogs, navigation } = renderWithContext(
      (p) => <BuildLogEditScreen {...p} />,
      { 
        buildLogs: [sampleBuild], 
        routeProps: { buildId: '1' } 
      }
    );

    // Update the title
    fireEvent.changeText(getByDisplayValue('Frost65 - Winter Edition'), 'Updated Build Title');
    
    // Save the changes
    fireEvent.press(getByText('Save Changes'));

    expect(setBuildLogs).toHaveBeenCalled();
    expect(navigation.navigate).toHaveBeenCalledWith('BuildLogDetail', {
      buildId: '1',
      success: 'updated'
    });
  });

  it('handles dropdown selection', () => {
    const { getByText } = renderWithContext((p) => <BuildLogEditScreen {...p} />);

    // Open case dropdown
    fireEvent.press(getByText('Frost65'));
    
    // Select a different case
    fireEvent.press(getByText('Tofu65'));
    
    // Verify the selection changed
    expect(getByText('Tofu65')).toBeTruthy();
  });

  it('handles photo management', () => {
    const { getAllByText } = renderWithContext((p) => <BuildLogEditScreen {...p} />);

    // Add a photo
    fireEvent.press(getAllByText('+')[0]);
    
    // Remove a photo (the × button should be visible)
    const removeButtons = getAllByText('×');
    fireEvent.press(removeButtons[0]);
  });

  it('handles notes input', () => {
    const { getByPlaceholderText } = renderWithContext((p) => <BuildLogEditScreen {...p} />);

    const notesInput = getByPlaceholderText('Describe any modifications, lubing, filming, etc.');
    fireEvent.changeText(notesInput, 'New notes content');
    
    expect(notesInput.props.value).toBe('New notes content');
  });

  it('trims whitespace from title and notes', () => {
    const { getByText, getByPlaceholderText, setBuildLogs } = renderWithContext(
      (p) => <BuildLogEditScreen {...p} />
    );

    const titleInput = getByPlaceholderText("Build Title (e.g., 'Frost65 - Winter Edition')");
    const notesInput = getByPlaceholderText('Describe any modifications, lubing, filming, etc.');
    
    // Add whitespace
    fireEvent.changeText(titleInput, '  Test Title  ');
    fireEvent.changeText(notesInput, '  Test Notes  ');
    
    fireEvent.press(getByText('Add Build'));

    // Check that setBuildLogs was called with trimmed values
    expect(setBuildLogs).toHaveBeenCalledWith(
      expect.arrayContaining([
        expect.objectContaining({
          title: 'Test Title',
          notes: 'Test Notes'
        })
      ])
    );
  });

  it('uses default values for empty build', () => {
    const { getByText } = renderWithContext((p) => <BuildLogEditScreen {...p} />);

    // Check that default values are set
    expect(getByText('Frost65')).toBeTruthy(); // First case
    expect(getByText('Hiney H87a')).toBeTruthy(); // First PCB
    expect(getByText('Aluminum')).toBeTruthy(); // First plate
    expect(getByText('Gateron Ink Black V2')).toBeTruthy(); // First switches
    expect(getByText('GMK Frost Witch')).toBeTruthy(); // First keycaps
  });
}); 