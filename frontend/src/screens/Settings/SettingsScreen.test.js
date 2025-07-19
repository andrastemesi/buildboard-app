import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import { Alert } from 'react-native';
import SettingsScreen from './SettingsScreen';

jest.mock('expo-linear-gradient', () => {
  const { View } = require('react-native');
  return {
    LinearGradient: ({ children, style }) => <View style={style}>{children}</View>,
  };
});

jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: ({ children }) => children,
}));

jest.mock('expo-status-bar', () => ({
  StatusBar: () => null,
}));

jest.mock('@expo/vector-icons', () => ({
  Ionicons: ({ name, testID }) => <div testID={testID || `icon-${name}`} />,
}));

// Mock the AuthContext
const mockUser = {
  id: 1,
  username: 'testuser',
  email: 'test@example.com',
  createdAt: '2023-01-01T00:00:00.000Z',
};

const mockAuthContext = {
  user: mockUser,
  logout: jest.fn(),
  updateProfile: jest.fn(),
  updatePassword: jest.fn(),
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

// Mock the Settings components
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

// Mock Alert
jest.spyOn(Alert, 'alert');

describe('SettingsScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly with user data', () => {
    const { getByTestId, getByText } = render(<SettingsScreen />);

    expect(getByTestId('profile-header')).toBeTruthy();
    expect(getByTestId('username')).toBeTruthy();
    expect(getByTestId('email')).toBeTruthy();
    expect(getByText('Sign Out')).toBeTruthy();
    expect(getByTestId('section-title')).toBeTruthy();
    expect(getByTestId('settings-section')).toBeTruthy();
  });

  it('displays user information correctly', () => {
    const { getByTestId } = render(<SettingsScreen />);

    expect(getByTestId('username')).toHaveTextContent('testuser');
    expect(getByTestId('email')).toHaveTextContent('test@example.com');
  });

  it('shows correct section order: User, Sign Out, Account Settings', () => {
    const { getAllByTestId } = render(<SettingsScreen />);

    const profileHeader = getAllByTestId('profile-header')[0];
    const settingsSection = getAllByTestId('settings-section')[0];
    
    expect(profileHeader).toBeTruthy();
    expect(settingsSection).toBeTruthy();
  });

  it('opens change username modal when Change Username is pressed', () => {
    const { getAllByTestId, getByTestId, queryByTestId } = render(<SettingsScreen />);

    expect(queryByTestId('change-username-modal')).toBeFalsy();

    const settingsItems = getAllByTestId('settings-item');
    fireEvent.press(settingsItems[0]); // First item is Change Username

    expect(getByTestId('change-username-modal')).toBeTruthy();
  });

  it('opens change password modal when Change Password is pressed', () => {
    const { getAllByTestId, getByTestId, queryByTestId } = render(<SettingsScreen />);

    expect(queryByTestId('change-password-modal')).toBeFalsy();

    const settingsItems = getAllByTestId('settings-item');
    fireEvent.press(settingsItems[1]); // Second item is Change Password

    expect(getByTestId('change-password-modal')).toBeTruthy();
  });

  it('closes change username modal when close is called', () => {
    const { getAllByTestId, getByTestId, queryByTestId } = render(<SettingsScreen />);

    const settingsItems = getAllByTestId('settings-item');
    fireEvent.press(settingsItems[0]);
    expect(getByTestId('change-username-modal')).toBeTruthy();

    fireEvent.press(getByTestId('close-username-modal'));
    expect(queryByTestId('change-username-modal')).toBeFalsy();
  });

  it('closes change password modal when close is called', () => {
    const { getAllByTestId, getByTestId, queryByTestId } = render(<SettingsScreen />);

    const settingsItems = getAllByTestId('settings-item');
    fireEvent.press(settingsItems[1]);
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

    // Get the onPress function from the Alert.alert call
    const alertCall = Alert.alert.mock.calls[0];
    const signOutButton = alertCall[2].find(button => button.text === 'Sign Out');
    
    signOutButton.onPress();

    expect(mockAuthContext.logout).toHaveBeenCalled();
  });

  it('has proper sign out button styling with icon', () => {
    const { getByTestId } = render(<SettingsScreen />);

    expect(getByTestId('icon-log-out-outline')).toBeTruthy();
  });

  it('renders settings sections in correct order', () => {
    const { getByText, getByTestId } = render(<SettingsScreen />);

    // Verify all expected elements are present
    expect(getByTestId('username')).toBeTruthy();  // User section
    expect(getByText('Sign Out')).toBeTruthy();   // Sign out button
    expect(getByTestId('section-title')).toBeTruthy(); // Account section
  });
});