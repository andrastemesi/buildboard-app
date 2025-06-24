import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { Alert } from 'react-native';
import ShareToRedditScreen from './ShareToRedditScreen';
import { BuildLogContext } from '../../context/BuildLogContext';
import { formatBuildForReddit } from '../../utils/redditFormatter';

// Mock expo-linear-gradient
jest.mock('expo-linear-gradient', () => {
  const { View } = require('react-native');
  return {
    LinearGradient: ({ children, style, ...props }) => (
      <View style={style} {...props}>
        {children}
      </View>
    ),
  };
});

// Mock the redditFormatter
jest.mock('../../utils/redditFormatter');

const sampleBuild = {
  id: '1',
  title: 'Frost65 - Winter Edition',
  case: 'Frost65',
  pcb: 'QMK PCB',
  plate: 'Aluminum',
  switches: 'Gateron Black Ink V2',
  keycaps: 'GMK Minimal',
  notes: 'Lubed and filmed switches',
  photos: ['photo1.jpg', 'photo2.jpg'],
  createdAt: '2024-01-15T10:00:00Z',
  updatedAt: '2024-01-15T10:00:00Z',
};

const mockFormatBuildForReddit = {
  title: '[Build] Frost65 - Winter Edition - My latest mechanical keyboard build',
  markdown: `# Frost65 - Winter Edition\n\nJust finished this build and wanted to share with the community! Here are the specs:\n\n| Component | Details |\n|---|---|\n| **Case** | Frost65 |\n| **PCB** | QMK PCB |\n| **Plate** | Aluminum |\n| **Switches** | Gateron Black Ink V2 |\n| **Keycaps** | GMK Minimal |\n| **Mods/Notes** | Lubed and filmed switches |\n\n---\n\n*Built and documented with [BuildBoard](https://buildboard.app) - the mechanical keyboard build companion app*`,
};

const renderWithContext = (Component, contextValue = { buildLogs: [sampleBuild] }) => {
  return render(
    <BuildLogContext.Provider value={contextValue}>
      <Component route={{ params: { buildId: '1' } }} navigation={{}} />
    </BuildLogContext.Provider>
  );
};

describe('ShareToRedditScreen', () => {
  beforeEach(() => {
    formatBuildForReddit.mockReturnValue(mockFormatBuildForReddit);
    Alert.alert = jest.fn();
  });

  it('renders the screen with build content', () => {
    const { getByText } = renderWithContext(ShareToRedditScreen);
    
    expect(getByText('Share to Reddit')).toBeTruthy();
    expect(getByText('Copy the content below and paste it to r/MechanicalKeyboards')).toBeTruthy();
    expect(getByText('Post Title')).toBeTruthy();
    expect(getByText('Post Content')).toBeTruthy();
    expect(getByText('Copy Title')).toBeTruthy();
    expect(getByText('Copy Content')).toBeTruthy();
    expect(getByText('Copy Full Post (Title + Content)')).toBeTruthy();
  });

  it('displays formatted title and markdown content', () => {
    const { getByText, getAllByText } = renderWithContext(ShareToRedditScreen);
    
    expect(getByText(mockFormatBuildForReddit.title)).toBeTruthy();
    expect(getAllByText(/Frost65 - Winter Edition/, { exact: false }).length).toBeGreaterThan(0);
    expect(getAllByText(/Just finished this build and wanted to share with the community!/, { exact: false }).length).toBeGreaterThan(0);
  });

  it('calls formatBuildForReddit with the correct build', () => {
    renderWithContext(ShareToRedditScreen);
    
    expect(formatBuildForReddit).toHaveBeenCalledWith(sampleBuild);
  });

  it('shows tips section', () => {
    const { getByText } = renderWithContext(ShareToRedditScreen);
    
    expect(getByText('💡 Tips for Reddit:')).toBeTruthy();
    expect(getByText('• Add your photos to the post')).toBeTruthy();
    expect(getByText('• Include sound tests if you have them')).toBeTruthy();
    expect(getByText('• Engage with comments to build community')).toBeTruthy();
  });

  it('handles copy title button press', () => {
    const { getByText } = renderWithContext(ShareToRedditScreen);
    
    const copyTitleButton = getByText('Copy Title');
    fireEvent.press(copyTitleButton);
    
    expect(Alert.alert).toHaveBeenCalledWith('Copied!', 'Title copied to clipboard.');
  });

  it('handles copy content button press', () => {
    const { getByText } = renderWithContext(ShareToRedditScreen);
    
    const copyContentButton = getByText('Copy Content');
    fireEvent.press(copyContentButton);
    
    expect(Alert.alert).toHaveBeenCalledWith('Copied!', 'Markdown copied to clipboard.');
  });

  it('handles copy full post button press', () => {
    const { getByText } = renderWithContext(ShareToRedditScreen);
    
    const copyAllButton = getByText('Copy Full Post (Title + Content)');
    fireEvent.press(copyAllButton);
    
    expect(Alert.alert).toHaveBeenCalledWith('Copied!', 'Full post copied to clipboard.');
  });

  it('shows error when build is not found', () => {
    // Render with a non-existent buildId
    const { getByText } = render(
      <BuildLogContext.Provider value={{ buildLogs: [sampleBuild] }}>
        <ShareToRedditScreen route={{ params: { buildId: 'non-existent' } }} navigation={{}} />
      </BuildLogContext.Provider>
    );
    
    expect(getByText('Build not found.')).toBeTruthy();
  });

  it('renders with empty buildLogs array', () => {
    const { getByText } = render(
      <BuildLogContext.Provider value={{ buildLogs: [] }}>
        <ShareToRedditScreen route={{ params: { buildId: '1' } }} navigation={{}} />
      </BuildLogContext.Provider>
    );
    
    expect(getByText('Build not found.')).toBeTruthy();
  });

  it('renders with different build data', () => {
    const differentBuild = {
      ...sampleBuild,
      title: 'Tofu65 - Black',
      case: 'Tofu65',
      switches: 'Cherry MX Red',
      keycaps: 'PBT Dye-Sub',
      notes: 'Stock build, no mods',
    };

    const differentMockFormat = {
      title: '[Build] Tofu65 - Black - My latest mechanical keyboard build',
      markdown: `# Tofu65 - Black\n\nJust finished this build and wanted to share with the community! Here are the specs:\n\n| Component | Details |\n|---|---|\n| **Case** | Tofu65 |\n| **PCB** | QMK PCB |\n| **Plate** | Aluminum |\n| **Switches** | Cherry MX Red |\n| **Keycaps** | PBT Dye-Sub |\n| **Mods/Notes** | Stock build, no mods |\n\n---\n\n*Built and documented with [BuildBoard](https://buildboard.app) - the mechanical keyboard build companion app*`,
    };

    formatBuildForReddit.mockReturnValue(differentMockFormat);

    const { getByText, getAllByText } = render(
      <BuildLogContext.Provider value={{ buildLogs: [differentBuild] }}>
        <ShareToRedditScreen route={{ params: { buildId: '1' } }} navigation={{}} />
      </BuildLogContext.Provider>
    );
    
    expect(getByText(differentMockFormat.title)).toBeTruthy();
    expect(getAllByText(/Tofu65 - Black/, { exact: false }).length).toBeGreaterThan(0);
    expect(getAllByText(/Cherry MX Red/, { exact: false }).length).toBeGreaterThan(0);
    expect(getAllByText(/Stock build, no mods/, { exact: false }).length).toBeGreaterThan(0);
  });

  it('renders with build containing missing optional fields', () => {
    const minimalBuild = {
      id: '1',
      title: 'Minimal Build',
      createdAt: '2024-01-15T10:00:00Z',
      updatedAt: '2024-01-15T10:00:00Z',
    };

    const minimalMockFormat = {
      title: '[Build] Minimal Build - My latest mechanical keyboard build',
      markdown: `# Minimal Build\n\nJust finished this build and wanted to share with the community! Here are the specs:\n\n| Component | Details |\n|---|---|\n| **Case** | Not specified |\n| **PCB** | Not specified |\n| **Plate** | Not specified |\n| **Switches** | Not specified |\n| **Keycaps** | Not specified |\n| **Mods/Notes** | Stock build |\n\n---\n\n*Built and documented with [BuildBoard](https://buildboard.app) - the mechanical keyboard build companion app*`,
    };

    formatBuildForReddit.mockReturnValue(minimalMockFormat);

    const { getByText, getAllByText } = render(
      <BuildLogContext.Provider value={{ buildLogs: [minimalBuild] }}>
        <ShareToRedditScreen route={{ params: { buildId: '1' } }} navigation={{}} />
      </BuildLogContext.Provider>
    );
    
    expect(getByText(minimalMockFormat.title)).toBeTruthy();
    expect(getAllByText(/Minimal Build/, { exact: false }).length).toBeGreaterThan(0);
    expect(getAllByText(/Not specified/, { exact: false }).length).toBeGreaterThan(0);
    expect(getAllByText(/Stock build/, { exact: false }).length).toBeGreaterThan(0);
  });
}); 