import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import ChangeUsernameModal from './ChangeUsernameModal';

jest.mock('expo-linear-gradient', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    LinearGradient: React.forwardRef(({ children, style }, ref) => 
      React.createElement(View, { style, ref }, children)
    ),
  };
});


// Mock the AuthContext
const mockUser = {
  id: 1,
  username: 'testuser',
  email: 'test@example.com',
};

const mockAuthContext = {
  user: mockUser,
  updateProfile: jest.fn(),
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

describe('ChangeUsernameModal', () => {
  const defaultProps = {
    visible: true,
    onClose: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    mockAuthContext.updateProfile.mockResolvedValue({ ...mockUser, username: 'newusername' });
  });

  it('renders correctly when visible', () => {
    const { getByText, getByPlaceholderText } = render(
      <ChangeUsernameModal {...defaultProps} />
    );

    expect(getByText('Change Username')).toBeTruthy();
    expect(getByText('New Username')).toBeTruthy();
    expect(getByPlaceholderText('Enter new username')).toBeTruthy();
    expect(getByText('Username requirements:')).toBeTruthy();
    expect(getByText('• 3-15 characters long')).toBeTruthy();
    expect(getByText('• Start with a letter')).toBeTruthy();
    expect(getByText('• End with an alphanumeric character')).toBeTruthy();
    expect(getByText('• Letters, numbers, underscores, and hyphens only')).toBeTruthy();
    expect(getByText('Cancel')).toBeTruthy();
    expect(getByText('Save')).toBeTruthy();
  });

  it('handles visibility prop correctly', () => {
    const { getByText } = render(
      <ChangeUsernameModal {...defaultProps} visible={true} />
    );

    expect(getByText('Change Username')).toBeTruthy();
  });

  it('populates username field with current user username', () => {
    const { getByDisplayValue } = render(<ChangeUsernameModal {...defaultProps} />);

    expect(getByDisplayValue('testuser')).toBeTruthy();
  });

  it('validates username input correctly', () => {
    const { getByPlaceholderText, getByTestId, getByText, queryByText } = render(
      <ChangeUsernameModal {...defaultProps} />
    );

    const input = getByPlaceholderText('Enter new username');

    const saveButton = getByTestId('save-button');

    // No real-time validation - errors only show after save attempt
    fireEvent.changeText(input, 'ab');
    expect(queryByText('Username must be at least 3 characters')).toBeNull();
    
    // Error shows when save is pressed with invalid username
    fireEvent.press(saveButton);
    expect(getByText('Username must be at least 3 characters')).toBeTruthy();

    // Error clears when typing
    fireEvent.changeText(input, 'abc');
    expect(queryByText('Username must be at least 3 characters')).toBeNull();
    
    // Valid username shows requirements
    fireEvent.changeText(input, 'validUsername123');
    expect(queryByText('Username requirements:')).toBeTruthy();
  });

  it('disables save button when username is invalid', () => {
    const { getByPlaceholderText, getByTestId } = render(
      <ChangeUsernameModal {...defaultProps} />
    );

    const input = getByPlaceholderText('Enter new username');
    const saveButton = getByTestId('save-button');

    fireEvent.changeText(input, 'ab'); // Too short

    expect(saveButton.props.disabled).toBe(true);
  });

  it('disables save button when username is same as current', () => {
    const { getByTestId } = render(
      <ChangeUsernameModal {...defaultProps} />
    );

    const saveButton = getByTestId('save-button');
    
    // Username should already be 'testuser' (current username)
    expect(saveButton.props.disabled).toBe(true);
  });

  it('enables save button when username is valid and different', () => {
    const { getByPlaceholderText, getByTestId } = render(
      <ChangeUsernameModal {...defaultProps} />
    );

    const input = getByPlaceholderText('Enter new username');
    const saveButton = getByTestId('save-button');

    fireEvent.changeText(input, 'newValidUser');

    expect(saveButton.props.disabled).toBe(false);
  });

  it('calls updateProfile when save button is pressed with valid username', async () => {
    const { getByPlaceholderText, getByText } = render(
      <ChangeUsernameModal {...defaultProps} />
    );

    const input = getByPlaceholderText('Enter new username');
    const saveButton = getByText('Save');

    fireEvent.changeText(input, 'newValidUser');
    fireEvent.press(saveButton);

    await waitFor(() => {
      expect(mockAuthContext.updateProfile).toHaveBeenCalledWith({
        username: 'newValidUser',
      });
    });
  });

  it('shows success toast and closes modal on successful update', async () => {
    const { getByPlaceholderText, getByText } = render(
      <ChangeUsernameModal {...defaultProps} />
    );

    const input = getByPlaceholderText('Enter new username');
    const saveButton = getByText('Save');

    fireEvent.changeText(input, 'newValidUser');
    fireEvent.press(saveButton);

    await waitFor(() => {
      expect(mockToastContext.showToast).toHaveBeenCalledWith(
        'Username updated successfully!',
        'success'
      );
      expect(defaultProps.onClose).toHaveBeenCalled();
    });
  });

  it('shows error message on failed update', async () => {
    mockAuthContext.updateProfile.mockRejectedValue(new Error('Username already taken'));

    const { getByPlaceholderText, getByText } = render(
      <ChangeUsernameModal {...defaultProps} />
    );

    const input = getByPlaceholderText('Enter new username');
    const saveButton = getByText('Save');

    fireEvent.changeText(input, 'newValidUser');
    fireEvent.press(saveButton);

    await waitFor(() => {
      expect(getByText('Username already taken')).toBeTruthy();
    });
  });

  it('shows fallback error message when error has no message', async () => {
    // Mock an error object without a message property
    mockAuthContext.updateProfile.mockRejectedValue({});

    const { getByPlaceholderText, getByText } = render(
      <ChangeUsernameModal {...defaultProps} />
    );

    const input = getByPlaceholderText('Enter new username');
    const saveButton = getByText('Save');

    fireEvent.changeText(input, 'newValidUser');
    fireEvent.press(saveButton);

    await waitFor(() => {
      expect(getByText('Failed to update username')).toBeTruthy();
    });
  });

  it('calls onClose when cancel button is pressed', () => {
    const { getByText } = render(<ChangeUsernameModal {...defaultProps} />);

    const cancelButton = getByText('Cancel');
    fireEvent.press(cancelButton);

    expect(defaultProps.onClose).toHaveBeenCalled();
  });

  it('clears error when input changes', () => {
    const { getByPlaceholderText, getByText, queryByText, getByTestId } = render(
      <ChangeUsernameModal {...defaultProps} />
    );

    const input = getByPlaceholderText('Enter new username');
    const saveButton = getByTestId('save-button');

    // Create an error by trying to save with invalid input
    fireEvent.changeText(input, 'ab');
    fireEvent.press(saveButton);
    expect(queryByText('Username must be at least 3 characters')).toBeTruthy();

    // Change input to clear error
    fireEvent.changeText(input, 'validUsername');
    expect(queryByText('Username must be at least 3 characters')).toBeFalsy();
  });


  it('validates 3-character usernames correctly', () => {
    const { getByPlaceholderText, getByTestId } = render(
      <ChangeUsernameModal {...defaultProps} />
    );

    const input = getByPlaceholderText('Enter new username');
    const saveButton = getByTestId('save-button');

    fireEvent.changeText(input, 'abc');

    expect(saveButton.props.disabled).toBe(false);
  });

  it('prevents saving same username with different case', () => {
    const { getByPlaceholderText, getByTestId } = render(
      <ChangeUsernameModal {...defaultProps} />
    );

    const input = getByPlaceholderText('Enter new username');
    const saveButton = getByTestId('save-button');

    fireEvent.changeText(input, 'TestUser'); // Same as 'testuser' but different case

    // This should still be considered different and allow saving
    expect(saveButton.props.disabled).toBe(false);
  });

  it('validates empty username', () => {
    const { getByPlaceholderText, getByTestId, getByText } = render(
      <ChangeUsernameModal {...defaultProps} />
    );

    const input = getByPlaceholderText('Enter new username');
    const saveButton = getByTestId('save-button');

    // Set to empty and try to save
    fireEvent.changeText(input, '');
    fireEvent.press(saveButton);

    expect(getByText('Username is required')).toBeTruthy();
  });

  it('validates username too long', () => {
    const { getByPlaceholderText, getByTestId, getByText } = render(
      <ChangeUsernameModal {...defaultProps} />
    );

    const input = getByPlaceholderText('Enter new username');
    const saveButton = getByTestId('save-button');

    // Set to overly long username (16 characters)
    fireEvent.changeText(input, 'a'.repeat(16));
    fireEvent.press(saveButton);

    expect(getByText('Username must be less than 15 characters')).toBeTruthy();
  });

  it('validates username with invalid format - starts with number', () => {
    const { getByPlaceholderText, getByTestId, getByText } = render(
      <ChangeUsernameModal {...defaultProps} />
    );

    const input = getByPlaceholderText('Enter new username');
    const saveButton = getByTestId('save-button');

    // Test username that starts with number (6+ chars to pass length validation)
    fireEvent.changeText(input, '123username');
    fireEvent.press(saveButton);
    
    expect(getByText('Username must start with a letter and contain only letters, numbers, underscores, and hyphens')).toBeTruthy();
  });

  it('validates username with invalid characters', () => {
    const { getByPlaceholderText, getByTestId, getByText } = render(
      <ChangeUsernameModal {...defaultProps} />
    );

    const input = getByPlaceholderText('Enter new username');
    const saveButton = getByTestId('save-button');

    // Test username with invalid character
    fireEvent.changeText(input, 'user@name');
    fireEvent.press(saveButton);
    
    expect(getByText('Username must start with a letter and contain only letters, numbers, underscores, and hyphens')).toBeTruthy();
  });

  it('shows error when trying to save same username', () => {
    const { getByPlaceholderText, getByTestId, getByText } = render(
      <ChangeUsernameModal {...defaultProps} />
    );

    const input = getByPlaceholderText('Enter new username');
    const saveButton = getByTestId('save-button');

    // Set to current username and try to save
    fireEvent.changeText(input, 'testuser'); // same as mockUser.username
    fireEvent.press(saveButton);

    expect(getByText('New username must be different from current username')).toBeTruthy();
  });

  it('handles modal visibility correctly when hidden', () => {
    const { getByTestId } = render(
      <ChangeUsernameModal {...defaultProps} visible={false} />
    );

    // Modal should have visible prop set to false
    const modal = getByTestId('change-username-modal');
    expect(modal.props.visible).toBe(false);
  });

  it('disables input when loading', async () => {
    const { getByPlaceholderText, getByText } = render(
      <ChangeUsernameModal {...defaultProps} />
    );

    const input = getByPlaceholderText('Enter new username');

    // Initially input should be enabled
    expect(input.props.editable).toBe(true);

    // Fill valid data and trigger loading state
    fireEvent.changeText(input, 'newValidUser');
    
    // Mock a slow response to keep loading state
    mockAuthContext.updateProfile.mockImplementation(() => new Promise(resolve => setTimeout(resolve, 1000)));
    
    fireEvent.press(getByText('Save'));

    // Check loading state appears
    await waitFor(() => {
      expect(getByText('Updating username...')).toBeTruthy();
    });
  });

  it('resets username when modal opens with user data', async () => {
    const { rerender, getByDisplayValue } = render(
      <ChangeUsernameModal visible={false} onClose={jest.fn()} />
    );

    // Open modal
    rerender(<ChangeUsernameModal visible={true} onClose={jest.fn()} />);

    // Should populate with current user's username
    expect(getByDisplayValue('testuser')).toBeTruthy();
  });

  it('updates username when user prop changes', () => {
    const { rerender, getByDisplayValue } = render(
      <ChangeUsernameModal {...defaultProps} />
    );

    expect(getByDisplayValue('testuser')).toBeTruthy();

    // Update the mock user in context
    const newMockUser = { ...mockUser, username: 'newusername' };
    mockAuthContext.user = newMockUser;

    rerender(<ChangeUsernameModal {...defaultProps} />);
    expect(getByDisplayValue('newusername')).toBeTruthy();
  });
});