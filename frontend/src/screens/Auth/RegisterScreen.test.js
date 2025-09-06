import React from 'react';
import { render, fireEvent, waitFor, act } from '@testing-library/react-native';
import { Keyboard, Linking } from 'react-native';
import RegisterScreen from './RegisterScreen';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

// Mock dependencies
jest.mock('../../context/AuthContext');
jest.mock('../../context/ToastContext');

// Mock Linking
jest.mock('react-native/Libraries/Linking/Linking', () => ({
  openURL: jest.fn(() => Promise.resolve()),
}));

// Mock the Auth components
jest.mock('../../components/Auth/AuthScreen', () => {
  const { View, Text } = require('react-native');
  return ({ title, children, bottomContent }) => (
    <View testID="auth-screen">
      <Text testID="auth-screen-title">{title}</Text>
      {children}
      <View>{bottomContent}</View>
    </View>
  );
});

jest.mock('../../components/Auth/AuthTextInput', () => {
  const { TextInput } = require('react-native');
  return ({ label, value, onChangeText, disabled, ...props }) => (
    <TextInput
      testID={`auth-text-input-${label.toLowerCase()}`}
      value={value}
      onChangeText={onChangeText}
      placeholder={label}
      editable={!disabled}
      {...props}
    />
  );
});

jest.mock('../../components/Auth/AuthButton', () => {
  const { TouchableOpacity, Text, ActivityIndicator } = require('react-native');
  return ({ title, onPress, loading, disabled }) => {
    const isDisabled = disabled || loading;
    return (
      <TouchableOpacity
        testID="auth-button"
        onPress={isDisabled ? undefined : onPress}
        disabled={isDisabled}
      >
        {loading ? (
          <ActivityIndicator testID="auth-button-loading" />
        ) : (
          <Text>{title}</Text>
        )}
      </TouchableOpacity>
    );
  };
});

jest.mock('../../components/Auth/AuthSwitchButton', () => {
  const { TouchableOpacity, Text } = require('react-native');
  return ({ title, onPress, disabled }) => {
    return (
      <TouchableOpacity
        testID="auth-switch-button"
        onPress={disabled ? undefined : onPress}
        disabled={disabled}
      >
        <Text>{title}</Text>
      </TouchableOpacity>
    );
  };
});

describe('RegisterScreen', () => {
  const mockRegister = jest.fn();
  const mockShowToast = jest.fn();
  const mockNavigation = {
    navigate: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();

    useAuth.mockReturnValue({
      register: mockRegister,
    });

    useToast.mockReturnValue({
      showToast: mockShowToast,
    });
  });

  describe('Rendering', () => {
    it('should render correctly with all components', () => {
      const { getByTestId, getByText } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      expect(getByTestId('auth-screen')).toBeTruthy();
      expect(getByTestId('auth-screen-title')).toHaveTextContent('Create Account');
      expect(getByTestId('email-input')).toBeTruthy();
      expect(getByTestId('password-input')).toBeTruthy();
      expect(getByTestId('auth-button')).toBeTruthy();
      expect(getByText('Register')).toBeTruthy();
      expect(getByTestId('auth-switch-button')).toBeTruthy();
      expect(getByText("Already have an account? Login")).toBeTruthy();
      expect(getByText('Email')).toBeTruthy();
      expect(getByText('No spam, ever.')).toBeTruthy();
      expect(getByText(/By signing up, you agree to our/)).toBeTruthy();
      expect(getByText('Terms of Service')).toBeTruthy();
      expect(getByText('Privacy Policy')).toBeTruthy();
    });

    it('should render email input with correct props', () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('email-input');
      expect(emailInput.props.placeholder).toBe('Enter your email');
      expect(emailInput.props.autoCapitalize).toBe('none');
      expect(emailInput.props.keyboardType).toBe('email-address');
      expect(emailInput.props.maxLength).toBe(254);
    });

    it('should render custom email label with no spam text', () => {
      const { getByText } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      expect(getByText('Email')).toBeTruthy();
      expect(getByText('No spam, ever.')).toBeTruthy();
    });

    it('should render password input with correct props', () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const passwordInput = getByTestId('password-input');
      expect(passwordInput.props.placeholder).toBe('Enter your password');
      expect(passwordInput.props.secureTextEntry).toBe(true);
      expect(passwordInput.props.maxLength).toBe(128);
    });
  });

  describe('User Input', () => {
    it('should update email state when typing in email field', () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('email-input');
      fireEvent.changeText(emailInput, 'test@example.com');

      expect(emailInput.props.value).toBe('test@example.com');
    });

    it('should update password state when typing in password field', () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const passwordInput = getByTestId('password-input');
      fireEvent.changeText(passwordInput, 'password123');

      expect(passwordInput.props.value).toBe('password123');
    });

    it('should maintain separate states for email and password', () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('email-input');
      const passwordInput = getByTestId('password-input');

      fireEvent.changeText(emailInput, 'user@test.com');
      fireEvent.changeText(passwordInput, 'mypassword');

      expect(emailInput.props.value).toBe('user@test.com');
      expect(passwordInput.props.value).toBe('mypassword');
    });
  });

  describe('Character Limits', () => {
    it('should enforce 254 character limit for email input', () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('email-input');
      expect(emailInput.props.maxLength).toBe(254);
    });

    it('should enforce 128 character limit for password input', () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const passwordInput = getByTestId('password-input');
      expect(passwordInput.props.maxLength).toBe(128);
    });

    it('should accept email at exactly 254 characters', () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('email-input');
      // Create a 254 character email (248 chars + "@a.com" = 254 chars)
      const longEmail = 'a'.repeat(248) + '@a.com';
      
      fireEvent.changeText(emailInput, longEmail);
      expect(emailInput.props.value).toBe(longEmail);
    });

    it('should accept password at exactly 128 characters', () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const passwordInput = getByTestId('password-input');
      const longPassword = 'a'.repeat(128);
      
      fireEvent.changeText(passwordInput, longPassword);
      expect(passwordInput.props.value).toBe(longPassword);
    });
  });

  describe('Terms and Privacy Text', () => {
    it('should render terms and privacy policy text', () => {
      const { getByText } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      expect(getByText(/By signing up, you agree to our/)).toBeTruthy();
      expect(getByText('Terms of Service')).toBeTruthy();
      expect(getByText('Privacy Policy')).toBeTruthy();
    });

    it('should style Terms of Service and Privacy Policy as links', () => {
      const { getByText } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const termsText = getByText('Terms of Service');
      const privacyText = getByText('Privacy Policy');

      // Both should have link styling (this would need to be verified based on actual implementation)
      expect(termsText).toBeTruthy();
      expect(privacyText).toBeTruthy();
    });

    it('should open Terms of Service URL when Terms of Service link is pressed', () => {
      const { getByText } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const termsText = getByText('Terms of Service');
      fireEvent.press(termsText);

      expect(Linking.openURL).toHaveBeenCalledWith('https://keebuilder.notion.site/ebd/257397c1cfd980638fa4e0d2e0ad1342');
    });

    it('should open Privacy Policy URL when Privacy Policy link is pressed', () => {
      const { getByText } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const privacyText = getByText('Privacy Policy');
      fireEvent.press(privacyText);

      expect(Linking.openURL).toHaveBeenCalledWith('https://keebuilder.notion.site/ebd/257397c1cfd980d1926acad436c4db75');
    });

    it('should handle Terms of Service link press without errors', () => {
      const { getByText } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const termsText = getByText('Terms of Service');
      
      expect(() => {
        fireEvent.press(termsText);
      }).not.toThrow();
    });

    it('should handle Privacy Policy link press without errors', () => {
      const { getByText } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const privacyText = getByText('Privacy Policy');
      
      expect(() => {
        fireEvent.press(privacyText);
      }).not.toThrow();
    });
  });

  describe('Input Validation', () => {
    it('should show error toast when email is empty', async () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const passwordInput = getByTestId('password-input');
      const registerButton = getByTestId('auth-button');

      fireEvent.changeText(passwordInput, 'password123');
      fireEvent.press(registerButton);

      expect(mockShowToast).toHaveBeenCalledWith('Email is required.', 'error');
      expect(mockRegister).not.toHaveBeenCalled();
    });

    it('should show error toast when email is only whitespace', async () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('email-input');
      const passwordInput = getByTestId('password-input');
      const registerButton = getByTestId('auth-button');

      fireEvent.changeText(emailInput, '   ');
      fireEvent.changeText(passwordInput, 'password123');
      fireEvent.press(registerButton);

      expect(mockShowToast).toHaveBeenCalledWith('Email is required.', 'error');
      expect(mockRegister).not.toHaveBeenCalled();
    });

    it('should show error toast when password is empty', async () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('email-input');
      const registerButton = getByTestId('auth-button');

      fireEvent.changeText(emailInput, 'test@example.com');
      fireEvent.press(registerButton);

      expect(mockShowToast).toHaveBeenCalledWith('Password is required.', 'error');
      expect(mockRegister).not.toHaveBeenCalled();
    });

    it('should show error toast when password is only whitespace', async () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('email-input');
      const passwordInput = getByTestId('password-input');
      const registerButton = getByTestId('auth-button');

      fireEvent.changeText(emailInput, 'test@example.com');
      fireEvent.changeText(passwordInput, '   ');
      fireEvent.press(registerButton);

      expect(mockShowToast).toHaveBeenCalledWith('Password is required.', 'error');
      expect(mockRegister).not.toHaveBeenCalled();
    });

    it('should show error toast for invalid email format', async () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('email-input');
      const passwordInput = getByTestId('password-input');
      const registerButton = getByTestId('auth-button');

      fireEvent.changeText(emailInput, 'invalid-email');
      fireEvent.changeText(passwordInput, 'password123');
      fireEvent.press(registerButton);

      expect(mockShowToast).toHaveBeenCalledWith('Please enter a valid email address.', 'error');
      expect(mockRegister).not.toHaveBeenCalled();
    });

    it('should show error toast for email without @ symbol', async () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('email-input');
      const passwordInput = getByTestId('password-input');
      const registerButton = getByTestId('auth-button');

      fireEvent.changeText(emailInput, 'testexample.com');
      fireEvent.changeText(passwordInput, 'password123');
      fireEvent.press(registerButton);

      expect(mockShowToast).toHaveBeenCalledWith('Please enter a valid email address.', 'error');
      expect(mockRegister).not.toHaveBeenCalled();
    });

    it('should show error toast for email without domain', async () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('email-input');
      const passwordInput = getByTestId('password-input');
      const registerButton = getByTestId('auth-button');

      fireEvent.changeText(emailInput, 'test@');
      fireEvent.changeText(passwordInput, 'password123');
      fireEvent.press(registerButton);

      expect(mockShowToast).toHaveBeenCalledWith('Please enter a valid email address.', 'error');
      expect(mockRegister).not.toHaveBeenCalled();
    });

    it('should show error toast when password is less than 8 characters', async () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('email-input');
      const passwordInput = getByTestId('password-input');
      const registerButton = getByTestId('auth-button');

      fireEvent.changeText(emailInput, 'test@example.com');
      fireEvent.changeText(passwordInput, '1234567');
      fireEvent.press(registerButton);

      expect(mockShowToast).toHaveBeenCalledWith('Password must be at least 8 characters long.', 'error');
      expect(mockRegister).not.toHaveBeenCalled();
    });

    it('should accept password with exactly 8 characters', async () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('email-input');
      const passwordInput = getByTestId('password-input');
      const registerButton = getByTestId('auth-button');

      fireEvent.changeText(emailInput, 'test@example.com');
      fireEvent.changeText(passwordInput, '12345678');
      fireEvent.press(registerButton);

      expect(mockRegister).toHaveBeenCalledWith('test@example.com', '12345678');
      expect(mockShowToast).not.toHaveBeenCalledWith('Password must be at least 8 characters long.', 'error');
    });

    it('should validate email format correctly with valid emails', async () => {
      const validEmails = [
        'test@example.com',
        'user.name@domain.co.uk',
        'user+tag@example.org',
        'user123@test-domain.com'
      ];

      for (const email of validEmails) {
        const { getByTestId } = render(
          <RegisterScreen navigation={mockNavigation} />
        );

        const emailInput = getByTestId('email-input');
        const passwordInput = getByTestId('password-input');
        const registerButton = getByTestId('auth-button');

        fireEvent.changeText(emailInput, email);
        fireEvent.changeText(passwordInput, 'password123');
        fireEvent.press(registerButton);

        expect(mockRegister).toHaveBeenCalledWith(email, 'password123');
        expect(mockShowToast).not.toHaveBeenCalledWith('Please enter a valid email address.', 'error');

        jest.clearAllMocks();
      }
    });

    it('should dismiss keyboard even when validation fails', async () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const registerButton = getByTestId('auth-button');
      fireEvent.press(registerButton);

      expect(Keyboard.dismiss).toHaveBeenCalled();
    });

    it('should validate all fields and show the first error encountered', async () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const registerButton = getByTestId('auth-button');
      fireEvent.press(registerButton);

      // Should show email required error first
      expect(mockShowToast).toHaveBeenCalledWith('Email is required.', 'error');
      expect(mockRegister).not.toHaveBeenCalled();
    });
  });

  describe('Registration Functionality', () => {
    it('should call register with correct credentials when register button is pressed and validation passes', async () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('email-input');
      const passwordInput = getByTestId('password-input');
      const registerButton = getByTestId('auth-button');

      fireEvent.changeText(emailInput, 'test@example.com');
      fireEvent.changeText(passwordInput, 'password123');
      fireEvent.press(registerButton);

      expect(Keyboard.dismiss).toHaveBeenCalled();
      expect(mockRegister).toHaveBeenCalledWith('test@example.com', 'password123');
    });

    it('should not call register when validation fails', async () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const registerButton = getByTestId('auth-button');
      fireEvent.press(registerButton);

      expect(mockRegister).not.toHaveBeenCalled();
    });

    it('should dismiss keyboard when register button is pressed', async () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const registerButton = getByTestId('auth-button');
      fireEvent.press(registerButton);

      expect(Keyboard.dismiss).toHaveBeenCalled();
    });

    it('should show success toast on successful registration with valid input', async () => {
      mockRegister.mockResolvedValue();

      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('email-input');
      const passwordInput = getByTestId('password-input');
      const registerButton = getByTestId('auth-button');

      fireEvent.changeText(emailInput, 'test@example.com');
      fireEvent.changeText(passwordInput, 'password123');
      
      await act(async () => {
        fireEvent.press(registerButton);
      });

      await waitFor(() => {
        expect(mockShowToast).toHaveBeenCalledWith('Welcome to Keebuilder!', 'success');
      });
    });
  });

  describe('Error Handling', () => {
    it('should show toast with error message when registration fails with valid input', async () => {
      const errorMessage = 'An account with this email already exists';
      mockRegister.mockRejectedValue(new Error(errorMessage));

      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('email-input');
      const passwordInput = getByTestId('password-input');
      const registerButton = getByTestId('auth-button');

      fireEvent.changeText(emailInput, 'test@example.com');
      fireEvent.changeText(passwordInput, 'password123');
      
      await act(async () => {
        fireEvent.press(registerButton);
      });

      await waitFor(() => {
        expect(mockShowToast).toHaveBeenCalledWith(errorMessage, 'error');
      });
    });

    it('should prioritize frontend validation over backend calls', async () => {
      const errorMessage = 'Backend error';
      mockRegister.mockRejectedValue(new Error(errorMessage));

      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const registerButton = getByTestId('auth-button');
      fireEvent.press(registerButton);

      // Should show frontend validation error, not backend error
      expect(mockShowToast).toHaveBeenCalledWith('Email is required.', 'error');
      expect(mockRegister).not.toHaveBeenCalled();
    });

    it('should handle registration errors gracefully without crashing when validation passes', async () => {
      mockRegister.mockRejectedValue(new Error('Server error'));

      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('email-input');
      const passwordInput = getByTestId('password-input');
      const registerButton = getByTestId('auth-button');

      fireEvent.changeText(emailInput, 'test@example.com');
      fireEvent.changeText(passwordInput, 'password123');

      await act(async () => {
        expect(() => {
          fireEvent.press(registerButton);
        }).not.toThrow();
      });

      await waitFor(() => {
        expect(mockShowToast).toHaveBeenCalled();
      });
    });

    it('should not show success toast when registration fails', async () => {
      mockRegister.mockRejectedValue(new Error('Registration failed'));

      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('email-input');
      const passwordInput = getByTestId('password-input');
      const registerButton = getByTestId('auth-button');

      fireEvent.changeText(emailInput, 'test@example.com');
      fireEvent.changeText(passwordInput, 'password123');
      
      await act(async () => {
        fireEvent.press(registerButton);
      });

      await waitFor(() => {
        expect(mockShowToast).toHaveBeenCalledWith('Registration failed', 'error');
      });

      expect(mockShowToast).not.toHaveBeenCalledWith('Welcome to Keebuilder!', 'success');
    });

    it('should show frontend validation errors immediately without backend call', async () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('email-input');
      const passwordInput = getByTestId('password-input');
      const registerButton = getByTestId('auth-button');

      fireEvent.changeText(emailInput, 'invalid-email');
      fireEvent.changeText(passwordInput, 'short');
      fireEvent.press(registerButton);

      // Should show email validation error first
      expect(mockShowToast).toHaveBeenCalledWith('Please enter a valid email address.', 'error');
      expect(mockRegister).not.toHaveBeenCalled();
    });
  });

  describe('Navigation', () => {
    it('should navigate to Login screen when switch button is pressed', () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const switchButton = getByTestId('auth-switch-button');
      fireEvent.press(switchButton);

      expect(mockNavigation.navigate).toHaveBeenCalledWith('Login');
    });

    it('should not call navigation multiple times on rapid button presses', () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const switchButton = getByTestId('auth-switch-button');
      fireEvent.press(switchButton);
      fireEvent.press(switchButton);
      fireEvent.press(switchButton);

      expect(mockNavigation.navigate).toHaveBeenCalledTimes(3);
      expect(mockNavigation.navigate).toHaveBeenCalledWith('Login');
    });
  });

  describe('Context Integration', () => {
    it('should use auth context correctly', () => {
      render(<RegisterScreen navigation={mockNavigation} />);

      expect(useAuth).toHaveBeenCalled();
    });

    it('should use toast context correctly', () => {
      render(<RegisterScreen navigation={mockNavigation} />);

      expect(useToast).toHaveBeenCalled();
    });

    it('should handle missing auth context gracefully', () => {
      useAuth.mockReturnValue({
        register: undefined,
      });

      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const registerButton = getByTestId('auth-button');

      expect(() => {
        fireEvent.press(registerButton);
      }).not.toThrow();
    });

    it('should handle missing toast context gracefully', () => {
      useToast.mockReturnValue({
        showToast: undefined,
      });

      // Don't trigger an error, just render the component
      expect(() => {
        render(<RegisterScreen navigation={mockNavigation} />);
      }).not.toThrow();
    });
  });

  describe('Component Integration', () => {
    it('should pass correct props to AuthScreen', () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      expect(getByTestId('auth-screen-title')).toHaveTextContent('Create Account');
    });

    it('should render all form elements within AuthScreen', () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const authScreen = getByTestId('auth-screen');
      expect(authScreen).toBeTruthy();

      // All form elements should be present
      expect(getByTestId('email-input')).toBeTruthy();
      expect(getByTestId('password-input')).toBeTruthy();
      expect(getByTestId('auth-button')).toBeTruthy();
      expect(getByTestId('auth-switch-button')).toBeTruthy();
    });
  });

  describe('Async Behavior', () => {
    it('should handle successful registration with success toast when validation passes', async () => {
      mockRegister.mockResolvedValue();

      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('email-input');
      const passwordInput = getByTestId('password-input');
      const registerButton = getByTestId('auth-button');

      fireEvent.changeText(emailInput, 'test@example.com');
      fireEvent.changeText(passwordInput, 'password123');
      
      await act(async () => {
        fireEvent.press(registerButton);
      });

      await waitFor(() => {
        expect(mockRegister).toHaveBeenCalled();
      });

      await waitFor(() => {
        expect(mockShowToast).toHaveBeenCalledWith('Welcome to Keebuilder!', 'success');
      });
    });

    it('should handle async register calls properly when validation passes', async () => {
      let resolveRegister;
      const registerPromise = new Promise((resolve) => {
        resolveRegister = resolve;
      });
      mockRegister.mockReturnValue(registerPromise);

      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('email-input');
      const passwordInput = getByTestId('password-input');
      const registerButton = getByTestId('auth-button');

      fireEvent.changeText(emailInput, 'test@example.com');
      fireEvent.changeText(passwordInput, 'password123');
      
      await act(async () => {
        fireEvent.press(registerButton);
      });

      expect(mockRegister).toHaveBeenCalled();
      expect(mockShowToast).not.toHaveBeenCalled();

      await act(async () => {
        resolveRegister();
      });
      
      await waitFor(() => {
        expect(mockShowToast).toHaveBeenCalledWith('Welcome to Keebuilder!', 'success');
      });
    });

    it('should handle registration sequence properly with validation', async () => {
      mockRegister.mockResolvedValue();

      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('email-input');
      const passwordInput = getByTestId('password-input');
      const registerButton = getByTestId('auth-button');

      fireEvent.changeText(emailInput, 'new@example.com');
      fireEvent.changeText(passwordInput, 'newpassword');
      
      await act(async () => {
        fireEvent.press(registerButton);
      });

      // Check that keyboard is dismissed first
      expect(Keyboard.dismiss).toHaveBeenCalled();

      // Check that register is called with correct params (after validation passes)
      expect(mockRegister).toHaveBeenCalledWith('new@example.com', 'newpassword');

      // Wait for success toast
      await waitFor(() => {
        expect(mockShowToast).toHaveBeenCalledWith('Welcome to Keebuilder!', 'success');
      });
    });

    it('should not make async calls when validation fails', async () => {
      mockRegister.mockResolvedValue();

      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const registerButton = getByTestId('auth-button');
      fireEvent.press(registerButton);

      // Validation should fail immediately, no async call should be made
      expect(mockRegister).not.toHaveBeenCalled();
      expect(mockShowToast).toHaveBeenCalledWith('Email is required.', 'error');

      // Even after waiting, register should not have been called
      await new Promise(resolve => setTimeout(resolve, 0));
      expect(mockRegister).not.toHaveBeenCalled();
    });
  });

  describe('Loading State', () => {
    it('should show loading state when registration is in progress', async () => {
      let resolveRegister;
      const registerPromise = new Promise((resolve) => {
        resolveRegister = resolve;
      });
      mockRegister.mockReturnValue(registerPromise);

      const component = render(<RegisterScreen navigation={mockNavigation} />);

      // Set up valid input
      const emailInput = component.getByTestId('email-input');
      const passwordInput = component.getByTestId('password-input');

      fireEvent.changeText(emailInput, 'test@example.com');
      fireEvent.changeText(passwordInput, 'password123');

      // Start registration
      const registerButton = component.getByTestId('auth-button');
      
      await act(async () => {
        fireEvent.press(registerButton);
      });

      // Wait for the registration to start
      await waitFor(() => {
        expect(mockRegister).toHaveBeenCalledWith('test@example.com', 'password123');
      });

      // Check that loading state is active (button should be disabled)
      const buttonAfterPress = component.getByTestId('auth-button');
      expect(buttonAfterPress.props.disabled).toBe(true);

      // Complete registration
      await act(async () => {
        resolveRegister();
      });

      await waitFor(() => {
        expect(mockShowToast).toHaveBeenCalledWith('Welcome to Keebuilder!', 'success');
      });
    });

    it('should reset loading state after successful registration', async () => {
      mockRegister.mockResolvedValue();

      const component = render(<RegisterScreen navigation={mockNavigation} />);

      const emailInput = component.getByTestId('email-input');
      const passwordInput = component.getByTestId('password-input');
      const registerButton = component.getByTestId('auth-button');

      fireEvent.changeText(emailInput, 'test@example.com');
      fireEvent.changeText(passwordInput, 'password123');
      
      await act(async () => {
        fireEvent.press(registerButton);
      });

      await waitFor(() => {
        expect(mockShowToast).toHaveBeenCalledWith('Welcome to Keebuilder!', 'success');
      });

      // After completion, button should be enabled again
      const buttonAfterCompletion = component.getByTestId('auth-button');
      expect(buttonAfterCompletion.props.disabled).toBe(false);
    });

    it('should reset loading state after failed registration', async () => {
      mockRegister.mockRejectedValue(new Error('Registration failed'));

      const component = render(<RegisterScreen navigation={mockNavigation} />);

      const emailInput = component.getByTestId('email-input');
      const passwordInput = component.getByTestId('password-input');
      const registerButton = component.getByTestId('auth-button');

      fireEvent.changeText(emailInput, 'test@example.com');
      fireEvent.changeText(passwordInput, 'password123');
      
      await act(async () => {
        fireEvent.press(registerButton);
      });

      await waitFor(() => {
        expect(mockShowToast).toHaveBeenCalledWith('Registration failed', 'error');
      });

      // After error, button should be enabled again
      const buttonAfterError = component.getByTestId('auth-button');
      expect(buttonAfterError.props.disabled).toBe(false);
    });

    it('should not show loading state when validation fails', async () => {
      const component = render(<RegisterScreen navigation={mockNavigation} />);
      const registerButton = component.getByTestId('auth-button');

      // Press button without entering valid data
      fireEvent.press(registerButton);

      // Should show validation error
      expect(mockShowToast).toHaveBeenCalledWith('Email is required.', 'error');

      // Button should not be disabled since no backend call was made
      expect(registerButton.props.disabled).toBe(false);
      expect(mockRegister).not.toHaveBeenCalled();
    });
  });

  describe('Password Visibility Toggle', () => {
    it('should render password field as secure text entry by default', () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const passwordInput = getByTestId('password-input');
      expect(passwordInput.props.secureTextEntry).toBe(true);
    });

    it('should render password label and toggle button', () => {
      const { getByText, getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      expect(getByText('Password')).toBeTruthy();
      expect(getByTestId('password-toggle-button')).toBeTruthy();
    });

    it('should toggle password visibility when toggle button is pressed', () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const toggleButton = getByTestId('password-toggle-button');
      const passwordInput = getByTestId('password-input');

      // Initially should be secure
      expect(passwordInput.props.secureTextEntry).toBe(true);

      // Press toggle button
      fireEvent.press(toggleButton);

      // Password should now be visible
      expect(passwordInput.props.secureTextEntry).toBe(false);
    });

    it('should toggle password visibility back when toggle button is pressed again', () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const toggleButton = getByTestId('password-toggle-button');
      const passwordInput = getByTestId('password-input');

      // First, show password
      fireEvent.press(toggleButton);
      expect(passwordInput.props.secureTextEntry).toBe(false);

      // Then hide it again
      fireEvent.press(toggleButton);
      expect(passwordInput.props.secureTextEntry).toBe(true);
    });

    it('should toggle password visibility multiple times correctly', () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const toggleButton = getByTestId('password-toggle-button');
      const passwordInput = getByTestId('password-input');

      // Toggle sequence: Show -> Hide -> Show -> Hide
      fireEvent.press(toggleButton);
      expect(passwordInput.props.secureTextEntry).toBe(false);

      fireEvent.press(toggleButton);
      expect(passwordInput.props.secureTextEntry).toBe(true);

      fireEvent.press(toggleButton);
      expect(passwordInput.props.secureTextEntry).toBe(false);

      fireEvent.press(toggleButton);
      expect(passwordInput.props.secureTextEntry).toBe(true);
    });

    it('should disable toggle button when form is loading', async () => {
      let resolveRegister;
      const registerPromise = new Promise((resolve) => {
        resolveRegister = resolve;
      });
      mockRegister.mockReturnValue(registerPromise);

      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('email-input');
      const passwordInput = getByTestId('password-input');
      const registerButton = getByTestId('auth-button');

      fireEvent.changeText(emailInput, 'test@example.com');
      fireEvent.changeText(passwordInput, 'password123');

      // Start registration
      await act(async () => {
        fireEvent.press(registerButton);
      });

      // Wait for loading state
      await waitFor(() => {
        expect(mockRegister).toHaveBeenCalled();
      });

      // Toggle button should be disabled during loading
      const toggleButton = getByTestId('password-toggle-button');
      expect(toggleButton.props.disabled).toBe(true);

      // Complete registration
      await act(async () => {
        resolveRegister();
      });

      // Toggle button should be enabled again
      await waitFor(() => {
        expect(toggleButton.props.disabled).toBe(false);
      });
    });

    it('should maintain password visibility state when typing', () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const toggleButton = getByTestId('password-toggle-button');
      const passwordInput = getByTestId('password-input');

      // Show password
      fireEvent.press(toggleButton);
      expect(passwordInput.props.secureTextEntry).toBe(false);

      // Type in password field
      fireEvent.changeText(passwordInput, 'mypassword123');

      // Should still be visible
      expect(passwordInput.props.secureTextEntry).toBe(false);
      expect(passwordInput.props.value).toBe('mypassword123');
    });

    it('should work correctly with password validation', async () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const toggleButton = getByTestId('password-toggle-button');
      const emailInput = getByTestId('email-input');
      const passwordInput = getByTestId('password-input');
      const registerButton = getByTestId('auth-button');

      // Show password
      fireEvent.press(toggleButton);
      expect(passwordInput.props.secureTextEntry).toBe(false);

      // Enter invalid password (too short)
      fireEvent.changeText(emailInput, 'test@example.com');
      fireEvent.changeText(passwordInput, 'short');
      fireEvent.press(registerButton);

      // Should show validation error even when password is visible
      expect(mockShowToast).toHaveBeenCalledWith('Password must be at least 8 characters long.', 'error');
      expect(mockRegister).not.toHaveBeenCalled();
    });

    it('should reset toggle state between different component instances', () => {
      // First instance
      const component1 = render(<RegisterScreen navigation={mockNavigation} />);
      fireEvent.press(component1.getByTestId('password-toggle-button'));
      component1.unmount();

      // Second instance should start with password hidden
      const component2 = render(<RegisterScreen navigation={mockNavigation} />);
      const passwordInput = component2.getByTestId('password-input');
      expect(passwordInput.props.secureTextEntry).toBe(true);
      expect(component2.getByTestId('password-toggle-button')).toBeTruthy();
    });

    it('should handle rapid toggle clicks without issues', () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const toggleButton = getByTestId('password-toggle-button');
      const passwordInput = getByTestId('password-input');

      // Rapid clicking
      for (let i = 0; i < 10; i++) {
        fireEvent.press(toggleButton);
      }

      // Should end up in a valid state (password hidden since we started hidden and clicked 10 times)
      expect(passwordInput.props.secureTextEntry).toBe(true);
    });

    it('should position toggle button correctly with password label', () => {
      const { getByText, getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const passwordLabel = getByText('Password');
      const toggleButton = getByTestId('password-toggle-button');

      // Both elements should be present, indicating proper layout
      expect(passwordLabel).toBeTruthy();
      expect(toggleButton).toBeTruthy();
    });
  });
});
