import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import { Alert, Linking } from 'react-native';

import SettingsScreen from './SettingsScreen';

// Mock for expo-linear-gradient
jest.mock('expo-linear-gradient', () => {
  const { View } = require('react-native');
  return {
    LinearGradient: ({ children, style }) => <View style={style}>{children}</View>,
  };
});

// Mock for react-native-safe-area-context
jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: ({ children }) => children,
}));

// Mock for expo-status-bar
jest.mock('expo-status-bar', () => ({
  StatusBar: () => null,
}));

// Mock for @expo/vector-icons
jest.mock('@expo/vector-icons', () => ({
  Ionicons: ({ name, testID }) => <div testID={testID || `icon-${name}`} />,
}));

// Mock the user API
jest.mock('../../api/user', () => ({
  updateMarketingPreference: jest.fn(),
  deleteAccount: jest.fn(),
}));

// Mock user data for the context
const mockUser = {
  id: 1,
  username: 'testuser',
  email: 'test@example.com',
  createdAt: '2023-01-01T00:00:00.000Z',
  marketing: false,
};

// Mock the AuthContext
const mockAuthContext = {
  user: mockUser,
  logout: jest.fn(),
  updateProfile: jest.fn(),
  updatePassword: jest.fn(),
  refreshProfile: jest.fn(),
};

jest.mock('../../context/AuthContext', () => ({
  useAuth: () => mockAuthContext,
}));

// Mock the ToastContext
const mockToastContext = {
  showToast: jest.fn(),
};

jest.mock('../../context/ToastContext', () => ({
  useToast: () => mockToastContext,
}));

// Mock the BuildLogContext
const mockBuildLogContext = {
  buildLogs: [],
};

jest.mock('../../context/BuildLogContext', () => ({
  useBuildLogs: () => mockBuildLogContext,
}));

// Mock the custom Settings components
jest.mock('../../components/Settings', () => ({
  ProfileHeader: ({ user }) => (
    <div testID="profile-header">
      <div testID="username">{user?.username}</div>
      <div testID="email">{user?.email}</div>
    </div>
  ),
  SettingsSection: ({ title, children }) => (
    <div testID="settings-section">
      <div testID="section-title">{title}</div>
      {children}
    </div>
  ),
  SettingsItem: ({ title, description, onPress, testID }) => (
    <div testID={testID || 'settings-item'} onPress={onPress}>
      <div testID="item-title">{title}</div>
      <div testID="item-description">{description}</div>
    </div>
  ),
  ChangeUsernameModal: ({ visible, onClose }) =>
    visible ? (
      <div testID="change-username-modal">
        <button testID="close-username-modal" onPress={onClose}>Close</button>
      </div>
    ) : null,
  ChangePasswordModal: ({ visible, onClose }) =>
    visible ? (
      <div testID="change-password-modal">
        <button testID="close-password-modal" onPress={onClose}>Close</button>
      </div>
    ) : null,
}));

// Spy on Alert.alert to track its calls
jest.spyOn(Alert, 'alert');

describe('SettingsScreen', () => {
  beforeEach(() => {
    // Clear all mocks before each test
    jest.clearAllMocks();
  });

  it('renders correctly with user data', () => {
    const { getByText } = render(<SettingsScreen />);

    expect(getByText('testuser')).toBeTruthy();
    expect(getByText('test@example.com')).toBeTruthy();
    expect(getByText('Sign Out')).toBeTruthy();
    expect(getByText('Username')).toBeTruthy();
    expect(getByText('Password')).toBeTruthy();
    expect(getByText('Keeb Updates')).toBeTruthy();
    expect(getByText('Follow Keebuilder')).toBeTruthy();
  });

  it('displays user information correctly', () => {
    const { getByText } = render(<SettingsScreen />);

    expect(getByText('testuser')).toBeTruthy();
    expect(getByText('test@example.com')).toBeTruthy();
  });

  it('displays NEW BUILDER badge when user has fewer than 5 build logs', () => {
    // Ensure mock has fewer than 5 build logs
    mockBuildLogContext.buildLogs = new Array(3).fill({});
    
    const { getByText } = render(<SettingsScreen />);
    
    expect(getByText('NEW BUILDER')).toBeTruthy();
  });

  it('displays KEEB ENTHUSIAST badge when user has 5-15 build logs', () => {
    // Update mock to have 10 build logs (within 5-15 range)
    mockBuildLogContext.buildLogs = new Array(10).fill({});

    const { getByText } = render(<SettingsScreen />);

    expect(getByText('KEEB ENTHUSIAST')).toBeTruthy();
  });

  it('displays KEEB EXPERT badge when user has 15+ build logs', () => {
    // Update mock to have 20 build logs
    mockBuildLogContext.buildLogs = new Array(20).fill({});

    const { getByText } = render(<SettingsScreen />);

    expect(getByText('KEEB EXPERT')).toBeTruthy();
  });

  it('displays FIRST USER badge when user created before 2025-09-30', () => {
    const { getByText } = render(<SettingsScreen />);

    expect(getByText('FIRST USER')).toBeTruthy();
  });

  it('does not display KEEB ENTHUSIAST badge when user has fewer than 5 build logs', () => {
    // Ensure mock has fewer than 5 build logs (NEW BUILDER range)
    mockBuildLogContext.buildLogs = new Array(3).fill({});
    
    const { queryByText } = render(<SettingsScreen />);
    
    expect(queryByText('KEEB ENTHUSIAST')).toBeFalsy();
    expect(queryByText('NEW BUILDER')).toBeTruthy();
  });

  it('does not display FIRST USER badge when user created after 2025-09-30', () => {
    // Update mock user to have a creation date after the cutoff
    const originalUser = mockAuthContext.user;
    mockAuthContext.user = {
      ...originalUser,
      createdAt: '2025-10-01T00:00:00.000Z'
    };
    
    const { queryByText } = render(<SettingsScreen />);
    
    expect(queryByText('FIRST USER')).toBeFalsy();
    
    // Restore original user
    mockAuthContext.user = originalUser;
  });

  it('displays fallback username when user has no username', () => {
    // Update mock user to have no username
    const originalUser = mockAuthContext.user;
    mockAuthContext.user = {
      ...originalUser,
      username: null
    };
    
    const { getByText } = render(<SettingsScreen />);
    
    expect(getByText('User')).toBeTruthy();
    
    // Restore original user
    mockAuthContext.user = originalUser;
  });

  it('does not display FIRST USER badge when user created after 2025-09-30', () => {
    // Update mock user to have a creation date after the cutoff
    const originalUser = mockAuthContext.user;
    mockAuthContext.user = {
      ...originalUser,
      createdAt: '2025-10-01T00:00:00.000Z'
    };
    
    const { queryByText } = render(<SettingsScreen />);
    
    expect(queryByText('FIRST USER')).toBeFalsy();
    
    // Restore original user
    mockAuthContext.user = originalUser;
  });

  it('opens change username modal when Username button is pressed', () => {
    const { getByText, getByTestId, queryByTestId } = render(<SettingsScreen />);

    expect(queryByTestId('change-username-modal')).toBeFalsy();

    fireEvent.press(getByText('Username'));

    expect(getByTestId('change-username-modal')).toBeTruthy();
  });

  it('opens change password modal when Password button is pressed', () => {
    const { getByText, getByTestId, queryByTestId } = render(<SettingsScreen />);

    expect(queryByTestId('change-password-modal')).toBeFalsy();

    fireEvent.press(getByText('Password'));

    expect(getByTestId('change-password-modal')).toBeTruthy();
  });

  it('closes change username modal when close is called', () => {
    const { getByText, getByTestId, queryByTestId } = render(<SettingsScreen />);

    fireEvent.press(getByText('Username'));
    expect(getByTestId('change-username-modal')).toBeTruthy();

    fireEvent.press(getByTestId('close-username-modal'));
    expect(queryByTestId('change-username-modal')).toBeFalsy();
  });

  it('closes change password modal when close is called', () => {
    const { getByText, getByTestId, queryByTestId } = render(<SettingsScreen />);

    fireEvent.press(getByText('Password'));
    expect(getByTestId('change-password-modal')).toBeTruthy();

    fireEvent.press(getByTestId('close-password-modal'));
    expect(queryByTestId('change-password-modal')).toBeFalsy();
  });

  it('shows logout confirmation alert when Sign Out is pressed', () => {
    const { getByText } = render(<SettingsScreen />);

    fireEvent.press(getByText('Sign Out'));

    expect(Alert.alert).toHaveBeenCalledWith(
      'Sign Out',
      'Are you sure you want to sign out?',
      expect.arrayContaining([
        expect.objectContaining({ text: 'Cancel', style: 'cancel' }),
        expect.objectContaining({
          text: 'Sign Out',
          style: 'destructive',
          onPress: mockAuthContext.logout
        }),
      ])
    );
  });

  it('calls logout when confirming sign out', () => {
    const { getByText } = render(<SettingsScreen />);

    fireEvent.press(getByText('Sign Out'));

    // Get the onPress function from the Alert.alert mock call
    const alertCall = Alert.alert.mock.calls[0];
    const signOutButton = alertCall[2].find(button => button.text === 'Sign Out');

    // Manually trigger the onPress function for the "Sign Out" button
    signOutButton.onPress();

    expect(mockAuthContext.logout).toHaveBeenCalled();
  });

  it('has proper sign out button styling with icon', () => {
    const { getByTestId } = render(<SettingsScreen />);

    expect(getByTestId('icon-log-out-outline')).toBeTruthy();
  });

  it('displays marketing email toggle', () => {
    const { getByText } = render(<SettingsScreen />);

    expect(getByText('Keeb Updates')).toBeTruthy();
    expect(getByText('Weekly gear & community news')).toBeTruthy();
  });

  it('handles marketing preference toggle', async () => {
    const { updateMarketingPreference } = require('../../api/user');
    updateMarketingPreference.mockResolvedValue({});

    const { getByTestId } = render(<SettingsScreen />);

    const toggle = getByTestId('marketing-toggle');
    
    fireEvent.press(toggle);

    await waitFor(() => {
      expect(updateMarketingPreference).toHaveBeenCalledWith(true);
      expect(mockAuthContext.refreshProfile).toHaveBeenCalled();
      expect(mockToastContext.showToast).toHaveBeenCalledWith('Marketing emails enabled', 'success');
    });
  });

  it('handles marketing preference toggle to disabled state', async () => {
    // Set initial state to enabled
    const originalUser = mockAuthContext.user;
    mockAuthContext.user = {
      ...originalUser,
      marketing: true
    };

    const { updateMarketingPreference } = require('../../api/user');
    updateMarketingPreference.mockResolvedValue({});

    const { getByTestId } = render(<SettingsScreen />);

    const toggle = getByTestId('marketing-toggle');
    
    fireEvent.press(toggle);

    await waitFor(() => {
      expect(updateMarketingPreference).toHaveBeenCalledWith(false);
      expect(mockAuthContext.refreshProfile).toHaveBeenCalled();
      expect(mockToastContext.showToast).toHaveBeenCalledWith('Marketing emails disabled', 'success');
    });

    // Restore original user
    mockAuthContext.user = originalUser;
  });

  it('handles marketing preference toggle failure', async () => {
    const { updateMarketingPreference } = require('../../api/user');
    updateMarketingPreference.mockRejectedValue(new Error('API Error'));

    const { getByTestId } = render(<SettingsScreen />);

    const toggle = getByTestId('marketing-toggle');
    
    fireEvent.press(toggle);

    await waitFor(() => {
      expect(mockToastContext.showToast).toHaveBeenCalledWith('Failed to update marketing preference', 'error');
      // The component should revert the toggle state when an error occurs
    });
  });

  it('renders KEEBBUILDER header', () => {
    const { getByText, getAllByText } = render(<SettingsScreen />);

    expect(getByText('K')).toBeTruthy();
    expect(getAllByText('E')).toHaveLength(3); // There are 3 'E's in KEEBBUILDER
    expect(getByText('B')).toBeTruthy();
    expect(getByText('U')).toBeTruthy();
    expect(getByText('I')).toBeTruthy();
    expect(getByText('L')).toBeTruthy();
    expect(getByText('D')).toBeTruthy();
    expect(getByText('R')).toBeTruthy();
  });

  it('displays fallback username when user has no username', () => {
    // Update mock user to have no username
    const originalUser = mockAuthContext.user;
    mockAuthContext.user = {
      ...originalUser,
      username: null
    };
    
    const { getByText } = render(<SettingsScreen />);

    expect(getByText('User')).toBeTruthy();
    
    // Restore original user
    mockAuthContext.user = originalUser;
  });

  describe('Social Links', () => {
    beforeEach(() => {
      jest.clearAllMocks();
    });

    it('displays the social links section', () => {
      const { getByText } = render(<SettingsScreen />);

      expect(getByText('Follow Keebuilder')).toBeTruthy();
    });

    it('displays all social media icons', () => {
      const { getByTestId } = render(<SettingsScreen />);

      expect(getByTestId('icon-logo-instagram')).toBeTruthy();
      expect(getByTestId('icon-logo-twitter')).toBeTruthy();
      expect(getByTestId('icon-logo-facebook')).toBeTruthy();
      expect(getByTestId('icon-globe-outline')).toBeTruthy();
      expect(getByTestId('icon-mail')).toBeTruthy();
    });

    it('opens Instagram link when Instagram icon is pressed', () => {
      const { getByTestId } = render(<SettingsScreen />);

      fireEvent.press(getByTestId('instagram-button'));

      expect(Linking.openURL).toHaveBeenCalledWith('https://www.instagram.com/keebuilder?igsh=MXh0emg1c2pzMnJseA==');
    });

    it('opens Twitter/X link when Twitter icon is pressed', () => {
      const { getByTestId } = render(<SettingsScreen />);

      fireEvent.press(getByTestId('twitter-button'));

      expect(Linking.openURL).toHaveBeenCalledWith('https://x.com/keebuilder37857');
    });

    it('opens Facebook link when Facebook icon is pressed', () => {
      const { getByTestId } = render(<SettingsScreen />);

      fireEvent.press(getByTestId('facebook-button'));

      expect(Linking.openURL).toHaveBeenCalledWith('https://www.facebook.com/share/1A49tPnZtA/');
    });

    it('opens website link when website icon is pressed', () => {
      const { getByTestId } = render(<SettingsScreen />);

      fireEvent.press(getByTestId('website-button'));

      expect(Linking.openURL).toHaveBeenCalledWith('https://www.keebuilder.com');
    });

    it('opens email when email icon is pressed', () => {
      const { getByTestId } = render(<SettingsScreen />);

      fireEvent.press(getByTestId('email-button'));

      expect(Linking.openURL).toHaveBeenCalledWith('mailto:support@keebuilder.com');
    });
  });

  describe('Legal Links', () => {
    beforeEach(() => {
      jest.clearAllMocks();
    });

    it('displays the legal links section', () => {
      const { getByText } = render(<SettingsScreen />);

      expect(getByText(/By using this app, you agree to our/)).toBeTruthy();
      expect(getByText('Terms of Service')).toBeTruthy();
      expect(getByText('Privacy Policy')).toBeTruthy();
    });

    it('opens Terms of Service URL when Terms of Service link is pressed', () => {
      const { getByText } = render(<SettingsScreen />);

      const termsText = getByText('Terms of Service');
      fireEvent.press(termsText);

      expect(Linking.openURL).toHaveBeenCalledWith('https://keebuilder.notion.site/ebd/257397c1cfd980638fa4e0d2e0ad1342');
    });

    it('opens Privacy Policy URL when Privacy Policy link is pressed', () => {
      const { getByText } = render(<SettingsScreen />);

      const privacyText = getByText('Privacy Policy');
      fireEvent.press(privacyText);

      expect(Linking.openURL).toHaveBeenCalledWith('https://keebuilder.notion.site/ebd/257397c1cfd980d1926acad436c4db75');
    });

    it('handles Terms of Service link press without errors', () => {
      const { getByText } = render(<SettingsScreen />);

      const termsText = getByText('Terms of Service');
      
      expect(() => {
        fireEvent.press(termsText);
      }).not.toThrow();
    });

    it('handles Privacy Policy link press without errors', () => {
      const { getByText } = render(<SettingsScreen />);

      const privacyText = getByText('Privacy Policy');
      
      expect(() => {
        fireEvent.press(privacyText);
      }).not.toThrow();
    });
  });

  it('displays newsletter icon in Keeb Updates section', () => {
    const { getByTestId } = render(<SettingsScreen />);

    expect(getByTestId('icon-newspaper-outline')).toBeTruthy();
  });

  describe('Delete Account', () => {
    beforeEach(() => {
      jest.clearAllMocks();
    });

    it('should render delete button in email row', () => {
      const { getByText } = render(<SettingsScreen />);
      
      expect(getByText('test@example.com')).toBeTruthy();
      expect(getByText('Delete')).toBeTruthy();
    });

    it('should open delete confirmation modal when delete button is pressed', () => {
      const { getByText, getAllByText } = render(<SettingsScreen />);
      
      const deleteButton = getByText('Delete');
      fireEvent.press(deleteButton);
      
      // Check for the modal title (should appear twice - once as title, once as button)
      const deleteAccountElements = getAllByText('Delete Account');
      expect(deleteAccountElements).toHaveLength(2);
      expect(getByText('This action cannot be undone. All your builds, votes, and account data will be permanently deleted.')).toBeTruthy();
    });

    it('should show confirmation input field', () => {
      const { getByText, getByPlaceholderText } = render(<SettingsScreen />);
      
      const deleteButton = getByText('Delete');
      fireEvent.press(deleteButton);
      
      expect(getByText('Type "understand" to confirm:')).toBeTruthy();
      expect(getByPlaceholderText('understand')).toBeTruthy();
    });

    it('should disable delete account button initially', () => {
      const { getByText, getAllByText } = render(<SettingsScreen />);
      
      const deleteButton = getByText('Delete');
      fireEvent.press(deleteButton);
      
      const confirmButtons = getAllByText('Delete Account');
      // The button should be disabled initially (the second element is the button)
      // Check the parent TouchableOpacity's disabled prop
      expect(confirmButtons[1].parent.props.disabled).toBe(true);
    });

    it('should enable delete account button when "understand" is typed', () => {
      const { getByText, getByPlaceholderText, getAllByText } = render(<SettingsScreen />);
      
      const deleteButton = getByText('Delete');
      fireEvent.press(deleteButton);
      
      const input = getByPlaceholderText('understand');
      fireEvent.changeText(input, 'understand');
      
      const confirmButtons = getAllByText('Delete Account');
      expect(confirmButtons[1].parent.props.disabled).toBe(false);
    });

    it('should be case insensitive for "understand" input', () => {
      const { getByText, getByPlaceholderText, getAllByText } = render(<SettingsScreen />);
      
      const deleteButton = getByText('Delete');
      fireEvent.press(deleteButton);
      
      const input = getByPlaceholderText('understand');
      fireEvent.changeText(input, 'UNDERSTAND');
      
      const confirmButtons = getAllByText('Delete Account');
      expect(confirmButtons[1].parent.props.disabled).toBe(false);
    });

    it('should handle extra spaces in "understand" input', () => {
      const { getByText, getByPlaceholderText, getAllByText } = render(<SettingsScreen />);
      
      const deleteButton = getByText('Delete');
      fireEvent.press(deleteButton);
      
      const input = getByPlaceholderText('understand');
      fireEvent.changeText(input, '  understand  ');
      
      const confirmButtons = getAllByText('Delete Account');
      expect(confirmButtons[1].parent.props.disabled).toBe(false);
    });

    it('should not enable button for incorrect text', () => {
      const { getByText, getByPlaceholderText, getAllByText } = render(<SettingsScreen />);
      
      const deleteButton = getByText('Delete');
      fireEvent.press(deleteButton);
      
      const input = getByPlaceholderText('understand');
      fireEvent.changeText(input, 'yes');
      
      const confirmButtons = getAllByText('Delete Account');
      expect(confirmButtons[1].parent.props.disabled).toBe(true);
    });

    it('should close modal when cancel button is pressed', () => {
      const { getByText, queryByText, getAllByText } = render(<SettingsScreen />);
      
      const deleteButton = getByText('Delete');
      fireEvent.press(deleteButton);
      
      expect(getAllByText('Delete Account')).toHaveLength(2);
      
      const cancelButton = getByText('Cancel');
      fireEvent.press(cancelButton);
      
      expect(queryByText('Delete Account')).toBeNull();
    });

    it('should show error toast when confirm text is incorrect', async () => {
      const { deleteAccount } = require('../../api/user');
      const { getByText, getByPlaceholderText, getAllByText } = render(<SettingsScreen />);
      
      const deleteButton = getByText('Delete');
      fireEvent.press(deleteButton);
      
      const input = getByPlaceholderText('understand');
      fireEvent.changeText(input, 'wrong');
      
      const confirmButtons = getAllByText('Delete Account');
      fireEvent.press(confirmButtons[1]);
      
      await waitFor(() => {
        expect(mockToastContext.showToast).toHaveBeenCalledWith(
          'Please type "understand" to confirm',
          'error'
        );
      });
      
      expect(deleteAccount).not.toHaveBeenCalled();
    });

    it('should call deleteAccount API when confirmation is correct', async () => {
      const { deleteAccount } = require('../../api/user');
      deleteAccount.mockResolvedValue({ message: 'Account deleted successfully' });
      
      const { getByText, getByPlaceholderText, getAllByText } = render(<SettingsScreen />);
      
      const deleteButton = getByText('Delete');
      fireEvent.press(deleteButton);
      
      const input = getByPlaceholderText('understand');
      fireEvent.changeText(input, 'understand');
      
      const confirmButtons = getAllByText('Delete Account');
      fireEvent.press(confirmButtons[1]);
      
      await waitFor(() => {
        expect(deleteAccount).toHaveBeenCalledTimes(1);
      });
    });

    it('should show success toast and logout on successful deletion', async () => {
      const { deleteAccount } = require('../../api/user');
      deleteAccount.mockResolvedValue({ message: 'Account deleted successfully' });
      
      const { getByText, getByPlaceholderText, getAllByText } = render(<SettingsScreen />);
      
      const deleteButton = getByText('Delete');
      fireEvent.press(deleteButton);
      
      const input = getByPlaceholderText('understand');
      fireEvent.changeText(input, 'understand');
      
      const confirmButtons = getAllByText('Delete Account');
      fireEvent.press(confirmButtons[1]);
      
      await waitFor(() => {
        expect(mockToastContext.showToast).toHaveBeenCalledWith(
          'Account deleted successfully',
          'success'
        );
        expect(mockAuthContext.logout).toHaveBeenCalledTimes(1);
      });
    });

    it('should show error toast on deletion failure', async () => {
      const { deleteAccount } = require('../../api/user');
      deleteAccount.mockRejectedValue(new Error('Network error'));
      
      const { getByText, getByPlaceholderText, getAllByText } = render(<SettingsScreen />);
      
      const deleteButton = getByText('Delete');
      fireEvent.press(deleteButton);
      
      const input = getByPlaceholderText('understand');
      fireEvent.changeText(input, 'understand');
      
      const confirmButtons = getAllByText('Delete Account');
      fireEvent.press(confirmButtons[1]);
      
      await waitFor(() => {
        expect(mockToastContext.showToast).toHaveBeenCalledWith(
          'Failed to delete account',
          'error'
        );
      });
      
      expect(mockAuthContext.logout).not.toHaveBeenCalled();
    });

    it('should reset input when modal is opened', () => {
      const { getByText, getByPlaceholderText } = render(<SettingsScreen />);
      
      // Open modal first time
      const deleteButton = getByText('Delete');
      fireEvent.press(deleteButton);
      
      const input = getByPlaceholderText('understand');
      fireEvent.changeText(input, 'some text');
      
      // Close modal
      const cancelButton = getByText('Cancel');
      fireEvent.press(cancelButton);
      
      // Open modal again
      fireEvent.press(deleteButton);
      
      const newInput = getByPlaceholderText('understand');
      expect(newInput.props.value).toBe('');
    });

    it('should display warning icon in modal header', () => {
      const { getByText, getByTestId, getAllByText } = render(<SettingsScreen />);
      
      const deleteButton = getByText('Delete');
      fireEvent.press(deleteButton);
      
      expect(getByTestId('icon-warning')).toBeTruthy();
      expect(getAllByText('Delete Account')).toHaveLength(2);
    });

    it('should have proper modal styling and layout', () => {
      const { getByText, getByPlaceholderText, getAllByText } = render(<SettingsScreen />);
      
      const deleteButton = getByText('Delete');
      fireEvent.press(deleteButton);
      
      // Check that all key elements are present
      expect(getAllByText('Delete Account')).toHaveLength(2);
      expect(getByText('This action cannot be undone. All your builds, votes, and account data will be permanently deleted.')).toBeTruthy();
      expect(getByText('Type "understand" to confirm:')).toBeTruthy();
      expect(getByPlaceholderText('understand')).toBeTruthy();
      expect(getByText('Cancel')).toBeTruthy();
    });

    it('should handle missing user gracefully', () => {
      const originalUser = mockAuthContext.user;
      mockAuthContext.user = null;
      
      const { getByText } = render(<SettingsScreen />);
      
      // Should not crash and should show delete button
      expect(getByText('Delete')).toBeTruthy();
      
      // Restore original user
      mockAuthContext.user = originalUser;
    });
  });
});
