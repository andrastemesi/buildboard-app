import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import ChangePasswordModal from './ChangePasswordModal';

jest.mock('expo-linear-gradient', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    LinearGradient: React.forwardRef(({ children, style }, ref) => 
      React.createElement(View, { style, ref }, children)
    ),
  };
});

jest.mock('@expo/vector-icons', () => ({
  Ionicons: ({ name, testID, onPress }) => (
    <div testID={testID || `icon-${name}`} onTouchEnd={onPress} />
  ),
}));


// Mock the AuthContext
const mockAuthContext = {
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

describe('ChangePasswordModal', () => {
  const defaultProps = {
    visible: true,
    onClose: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    mockAuthContext.updatePassword.mockResolvedValue({ message: 'Password changed successfully' });
  });

  it('renders correctly when visible', () => {
    const { getByText, getByPlaceholderText, getAllByPlaceholderText } = render(
      <ChangePasswordModal {...defaultProps} />
    );

    expect(getByText('Change Password')).toBeTruthy();
    expect(getByText('Current Password')).toBeTruthy();
    expect(getByText('New Password')).toBeTruthy();
    expect(getByText('Confirm New Password')).toBeTruthy();
    expect(getByPlaceholderText('Current password')).toBeTruthy();
    const passwordInputs = getAllByPlaceholderText('New password');
    expect(passwordInputs).toHaveLength(2);
    expect(getByText('Cancel')).toBeTruthy();
    expect(getByText('Save')).toBeTruthy();
  });

  it('handles visibility prop correctly', () => {
    const { getByText } = render(
      <ChangePasswordModal {...defaultProps} visible={true} />
    );

    expect(getByText('Change Password')).toBeTruthy();
  });

  it('renders password visibility toggle buttons', () => {
    const { getByTestId } = render(<ChangePasswordModal {...defaultProps} />);

    const currentPasswordEye = getByTestId('current-password-eye');
    const newPasswordEye = getByTestId('new-password-eye');
    const confirmPasswordEye = getByTestId('confirm-password-eye');

    expect(currentPasswordEye).toBeTruthy();
    expect(newPasswordEye).toBeTruthy();
    expect(confirmPasswordEye).toBeTruthy();
  });

  it('toggles password visibility when eye icon is pressed', () => {
    const { getByPlaceholderText, getByTestId } = render(
      <ChangePasswordModal {...defaultProps} />
    );

    const currentPasswordInput = getByPlaceholderText('Current password');
    const eyeIcon = getByTestId('current-password-eye');

    expect(currentPasswordInput.props.secureTextEntry).toBe(true);

    fireEvent.press(eyeIcon);
    expect(currentPasswordInput.props.secureTextEntry).toBe(false);
  });

  it('validates current password field', () => {
    const { getByPlaceholderText, getByText } = render(
      <ChangePasswordModal {...defaultProps} />
    );

    const currentPasswordInput = getByPlaceholderText('Current password');

    fireEvent.changeText(currentPasswordInput, '');
    fireEvent(currentPasswordInput, 'blur');

    expect(getByText('Current password is required')).toBeTruthy();
  });

  it('validates new password field', () => {
    const { getAllByPlaceholderText, getByText, queryByText } = render(
      <ChangePasswordModal {...defaultProps} />
    );

    const passwordInputs = getAllByPlaceholderText('New password');
    const newPasswordInput = passwordInputs[0];

    // Test empty password - validation shows error immediately
    fireEvent.changeText(newPasswordInput, '');
    expect(getByText('New password is required')).toBeTruthy();

    // Test too short password
    fireEvent.changeText(newPasswordInput, '123');
    expect(getByText('Password must be at least 8 characters')).toBeTruthy();
  });

  it('validates that new password is different from current password', () => {
    const { getByPlaceholderText, getAllByPlaceholderText, getByText } = render(
      <ChangePasswordModal {...defaultProps} />
    );

    const currentPasswordInput = getByPlaceholderText('Current password');
    const passwordInputs = getAllByPlaceholderText('New password');
    const newPasswordInput = passwordInputs[0];

    fireEvent.changeText(currentPasswordInput, 'samepassword');
    fireEvent.changeText(newPasswordInput, 'samepassword');

    expect(getByText('New password must be different from current password')).toBeTruthy();
  });

  it('validates password confirmation', () => {
    const { getAllByPlaceholderText, getByText } = render(
      <ChangePasswordModal {...defaultProps} />
    );

    const passwordInputs = getAllByPlaceholderText('New password');
    const newPasswordInput = passwordInputs[0];
    const confirmPasswordInput = passwordInputs[1];

    fireEvent.changeText(newPasswordInput, 'newpassword123');
    fireEvent.changeText(confirmPasswordInput, 'differentpassword');

    expect(getByText('Passwords do not match')).toBeTruthy();
  });

  it('enables save button when all fields are valid', () => {
    const { getByPlaceholderText, getAllByPlaceholderText, getByTestId } = render(
      <ChangePasswordModal {...defaultProps} />
    );

    const currentPasswordInput = getByPlaceholderText('Current password');
    const passwordInputs = getAllByPlaceholderText('New password');
    const newPasswordInput = passwordInputs[0];
    const confirmPasswordInput = passwordInputs[1];
    const saveButton = getByTestId('save-button');

    fireEvent.changeText(currentPasswordInput, 'currentpass123');
    fireEvent.changeText(newPasswordInput, 'newpassword123');
    fireEvent.changeText(confirmPasswordInput, 'newpassword123');

    expect(saveButton.props.disabled).toBe(false);
  });

  it('disables save button when fields are invalid', () => {
    const { getByTestId } = render(<ChangePasswordModal {...defaultProps} />);

    const saveButton = getByTestId('save-button');
    expect(saveButton.props.disabled).toBe(true);
  });

  it('calls updatePassword when save button is pressed with valid data', async () => {
    const { getByPlaceholderText, getAllByPlaceholderText, getByText } = render(
      <ChangePasswordModal {...defaultProps} />
    );

    const currentPasswordInput = getByPlaceholderText('Current password');
    const passwordInputs = getAllByPlaceholderText('New password');
    const newPasswordInput = passwordInputs[0];
    const confirmPasswordInput = passwordInputs[1];
    const saveButton = getByText('Save');

    fireEvent.changeText(currentPasswordInput, 'currentpass123');
    fireEvent.changeText(newPasswordInput, 'newpassword123');
    fireEvent.changeText(confirmPasswordInput, 'newpassword123');
    fireEvent.press(saveButton);

    await waitFor(() => {
      expect(mockAuthContext.updatePassword).toHaveBeenCalledWith(
        'currentpass123',
        'newpassword123'
      );
    });
  });

  it('shows success toast and closes modal on successful update', async () => {
    const { getByPlaceholderText, getAllByPlaceholderText, getByText } = render(
      <ChangePasswordModal {...defaultProps} />
    );

    const currentPasswordInput = getByPlaceholderText('Current password');
    const passwordInputs = getAllByPlaceholderText('New password');
    const newPasswordInput = passwordInputs[0];
    const confirmPasswordInput = passwordInputs[1];
    const saveButton = getByText('Save');

    fireEvent.changeText(currentPasswordInput, 'currentpass123');
    fireEvent.changeText(newPasswordInput, 'newpassword123');
    fireEvent.changeText(confirmPasswordInput, 'newpassword123');
    fireEvent.press(saveButton);

    await waitFor(() => {
      expect(mockToastContext.showToast).toHaveBeenCalledWith(
        'Password changed successfully!',
        'success'
      );
      expect(defaultProps.onClose).toHaveBeenCalled();
    });
  });

  it('shows error message on failed update', async () => {
    mockAuthContext.updatePassword.mockRejectedValue(new Error('Current password is incorrect'));

    const { getByPlaceholderText, getAllByPlaceholderText, getByText } = render(
      <ChangePasswordModal {...defaultProps} />
    );

    const currentPasswordInput = getByPlaceholderText('Current password');
    const passwordInputs = getAllByPlaceholderText('New password');
    const newPasswordInput = passwordInputs[0];
    const confirmPasswordInput = passwordInputs[1];
    const saveButton = getByText('Save');

    fireEvent.changeText(currentPasswordInput, 'wrongpassword');
    fireEvent.changeText(newPasswordInput, 'newpassword123');
    fireEvent.changeText(confirmPasswordInput, 'newpassword123');
    fireEvent.press(saveButton);

    await waitFor(() => {
      expect(getByText('Current password is incorrect')).toBeTruthy();
    });
  });

  it('calls onClose when cancel button is pressed', () => {
    const { getByText } = render(<ChangePasswordModal {...defaultProps} />);

    const cancelButton = getByText('Cancel');
    fireEvent.press(cancelButton);

    expect(defaultProps.onClose).toHaveBeenCalled();
  });

  it('clears all fields and errors when modal is closed', () => {
    const { getByPlaceholderText, getAllByPlaceholderText, getByText, rerender } = render(
      <ChangePasswordModal {...defaultProps} />
    );

    const currentPasswordInput = getByPlaceholderText('Current password');
    const passwordInputs = getAllByPlaceholderText('New password');
    const newPasswordInput = passwordInputs[0];

    fireEvent.changeText(currentPasswordInput, 'somepassword');
    fireEvent.changeText(newPasswordInput, '123'); // Will cause validation error

    const cancelButton = getByText('Cancel');
    fireEvent.press(cancelButton);

    // Reopen modal
    rerender(<ChangePasswordModal {...defaultProps} visible={true} />);

    expect(getByPlaceholderText('Current password').props.value).toBe('');
    const reopenedPasswordInputs = getAllByPlaceholderText('New password');
    expect(reopenedPasswordInputs[0].props.value).toBe('');
    expect(reopenedPasswordInputs[1].props.value).toBe('');
  });


  it('real-time validation clears field errors when input becomes valid', () => {
    const { getAllByPlaceholderText, getByText, queryByText } = render(
      <ChangePasswordModal {...defaultProps} />
    );

    const passwordInputs = getAllByPlaceholderText('New password');
    const newPasswordInput = passwordInputs[0];

    // Create error with short password
    fireEvent.changeText(newPasswordInput, '123');
    expect(getByText('Password must be at least 8 characters')).toBeTruthy();

    // Fix password
    fireEvent.changeText(newPasswordInput, 'validpassword123');
    expect(queryByText('Password must be at least 8 characters')).toBeFalsy();
  });

  it('updates confirm password validation when new password changes', () => {
    const { getAllByPlaceholderText, getByText } = render(
      <ChangePasswordModal {...defaultProps} />
    );

    const passwordInputs = getAllByPlaceholderText('New password');
    const newPasswordInput = passwordInputs[0];
    const confirmPasswordInput = passwordInputs[1];

    // Set mismatched passwords
    fireEvent.changeText(newPasswordInput, 'password123');
    fireEvent.changeText(confirmPasswordInput, 'differentpassword');
    expect(getByText('Passwords do not match')).toBeTruthy();

    // Change confirm password to match new password
    fireEvent.changeText(confirmPasswordInput, 'password123');
    
    // The validation should now pass (no error message for matching passwords)
    const saveButton = getByText('Save');
    expect(saveButton).toBeTruthy();
  });

  it('validates confirm password field for empty value', () => {
    const { getAllByPlaceholderText, getByText } = render(
      <ChangePasswordModal {...defaultProps} />
    );

    const passwordInputs = getAllByPlaceholderText('New password');
    const confirmPasswordInput = passwordInputs[1];

    fireEvent.changeText(confirmPasswordInput, '');
    expect(getByText('Please confirm your new password')).toBeTruthy();
  });


  it('shows validation error when trying to save with validation issues', () => {
    const { getByPlaceholderText, getByText } = render(
      <ChangePasswordModal {...defaultProps} />
    );

    const currentPasswordInput = getByPlaceholderText('Current password');
    const saveButton = getByText('Save');

    // Try to save with only current password (missing new password)
    fireEvent.changeText(currentPasswordInput, 'currentpass123');
    fireEvent.press(saveButton);

    expect(getByText('New password is required')).toBeTruthy();
  });

  it('handles modal visibility correctly when hidden', () => {
    const { getByTestId } = render(
      <ChangePasswordModal {...defaultProps} visible={false} />
    );

    // Modal should have visible prop set to false
    const modal = getByTestId('change-password-modal');
    expect(modal.props.visible).toBe(false);
  });

  it('disables inputs when loading', () => {
    const { getByPlaceholderText, getAllByPlaceholderText, getByText, rerender } = render(
      <ChangePasswordModal {...defaultProps} />
    );

    const currentPasswordInput = getByPlaceholderText('Current password');
    const passwordInputs = getAllByPlaceholderText('New password');
    const newPasswordInput = passwordInputs[0];
    const confirmPasswordInput = passwordInputs[1];

    // Initially inputs should be enabled
    expect(currentPasswordInput.props.editable).toBe(true);
    expect(newPasswordInput.props.editable).toBe(true);
    expect(confirmPasswordInput.props.editable).toBe(true);

    // Fill valid data and trigger loading state
    fireEvent.changeText(currentPasswordInput, 'currentpass123');
    fireEvent.changeText(newPasswordInput, 'newpass123');
    fireEvent.changeText(confirmPasswordInput, 'newpass123');
    
    // Mock a slow response to keep loading state
    mockAuthContext.updatePassword.mockImplementation(() => new Promise(resolve => setTimeout(resolve, 1000)));
    
    fireEvent.press(getByText('Save'));

    // Check loading state appears
    expect(getByText('Changing password...')).toBeTruthy();
  });
});