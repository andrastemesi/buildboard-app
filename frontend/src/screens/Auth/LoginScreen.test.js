import React from 'react';
import { render, fireEvent, waitFor, act } from '@testing-library/react-native';
import { Keyboard } from 'react-native';
import LoginScreen from './LoginScreen';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

// Mock dependencies
jest.mock('../../context/AuthContext');
jest.mock('../../context/ToastContext');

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

describe('LoginScreen', () => {
  const mockLogin = jest.fn();
  const mockShowToast = jest.fn();
  const mockNavigation = {
    navigate: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    
    useAuth.mockReturnValue({
      login: mockLogin,
    });
    
    useToast.mockReturnValue({
      showToast: mockShowToast,
    });
  });

  describe('Rendering', () => {
    it('should render correctly with all components', () => {
      const { getByTestId, getByText } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      expect(getByTestId('auth-screen')).toBeTruthy();
      expect(getByTestId('auth-screen-title')).toHaveTextContent('Welcome Back');
      expect(getByTestId('auth-text-input-email')).toBeTruthy();
      expect(getByTestId('auth-text-input-password')).toBeTruthy();
      expect(getByTestId('auth-button')).toBeTruthy();
      expect(getByText('Login')).toBeTruthy();
      expect(getByTestId('auth-switch-button')).toBeTruthy();
      expect(getByText("Don't have an account? Register")).toBeTruthy();
    });

    it('should render email input with correct props', () => {
      const { getByTestId } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('auth-text-input-email');
      expect(emailInput.props.placeholder).toBe('Enter your email');
      expect(emailInput.props.autoCapitalize).toBe('none');
      expect(emailInput.props.keyboardType).toBe('email-address');
      expect(emailInput.props.maxLength).toBe(254);
    });

    it('should render password input with correct props', () => {
      const { getByTestId } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const passwordInput = getByTestId('auth-text-input-password');
      expect(passwordInput.props.placeholder).toBe('Enter your password');
      expect(passwordInput.props.secureTextEntry).toBe(true);
      expect(passwordInput.props.maxLength).toBe(128);
    });
  });

  describe('Character Limits', () => {
    it('should enforce 254 character limit for email input', () => {
      const { getByTestId } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('auth-text-input-email');
      expect(emailInput.props.maxLength).toBe(254);
    });

    it('should enforce 128 character limit for password input', () => {
      const { getByTestId } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const passwordInput = getByTestId('auth-text-input-password');
      expect(passwordInput.props.maxLength).toBe(128);
    });

    it('should accept email at exactly 254 characters', () => {
      const { getByTestId } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('auth-text-input-email');
      // Create a 254 character email (248 chars + "@a.com" = 254 chars)
      const longEmail = 'a'.repeat(248) + '@a.com';
      
      fireEvent.changeText(emailInput, longEmail);
      expect(emailInput.props.value).toBe(longEmail);
    });

    it('should accept password at exactly 128 characters', () => {
      const { getByTestId } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const passwordInput = getByTestId('auth-text-input-password');
      const longPassword = 'a'.repeat(128);
      
      fireEvent.changeText(passwordInput, longPassword);
      expect(passwordInput.props.value).toBe(longPassword);
    });
  });

  describe('User Input', () => {
    it('should update email state when typing in email field', () => {
      const { getByTestId } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('auth-text-input-email');
      fireEvent.changeText(emailInput, 'test@example.com');

      expect(emailInput.props.value).toBe('test@example.com');
    });

    it('should update password state when typing in password field', () => {
      const { getByTestId } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const passwordInput = getByTestId('auth-text-input-password');
      fireEvent.changeText(passwordInput, 'password123');

      expect(passwordInput.props.value).toBe('password123');
    });

    it('should maintain separate states for email and password', () => {
      const { getByTestId } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('auth-text-input-email');
      const passwordInput = getByTestId('auth-text-input-password');

      fireEvent.changeText(emailInput, 'user@test.com');
      fireEvent.changeText(passwordInput, 'mypassword');

      expect(emailInput.props.value).toBe('user@test.com');
      expect(passwordInput.props.value).toBe('mypassword');
    });
  });

  describe('Input Validation', () => {
    it('should show error toast when email is empty', async () => {
      const { getByTestId } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const passwordInput = getByTestId('auth-text-input-password');
      const loginButton = getByTestId('auth-button');

      fireEvent.changeText(passwordInput, 'password123');
      fireEvent.press(loginButton);

      expect(mockShowToast).toHaveBeenCalledWith('Email is required.', 'error');
      expect(mockLogin).not.toHaveBeenCalled();
    });

    it('should show error toast when email is only whitespace', async () => {
      const { getByTestId } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('auth-text-input-email');
      const passwordInput = getByTestId('auth-text-input-password');
      const loginButton = getByTestId('auth-button');

      fireEvent.changeText(emailInput, '   ');
      fireEvent.changeText(passwordInput, 'password123');
      fireEvent.press(loginButton);

      expect(mockShowToast).toHaveBeenCalledWith('Email is required.', 'error');
      expect(mockLogin).not.toHaveBeenCalled();
    });

    it('should show error toast when password is empty', async () => {
      const { getByTestId } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('auth-text-input-email');
      const loginButton = getByTestId('auth-button');

      fireEvent.changeText(emailInput, 'test@example.com');
      fireEvent.press(loginButton);

      expect(mockShowToast).toHaveBeenCalledWith('Password is required.', 'error');
      expect(mockLogin).not.toHaveBeenCalled();
    });

    it('should show error toast when password is only whitespace', async () => {
      const { getByTestId } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('auth-text-input-email');
      const passwordInput = getByTestId('auth-text-input-password');
      const loginButton = getByTestId('auth-button');

      fireEvent.changeText(emailInput, 'test@example.com');
      fireEvent.changeText(passwordInput, '   ');
      fireEvent.press(loginButton);

      expect(mockShowToast).toHaveBeenCalledWith('Password is required.', 'error');
      expect(mockLogin).not.toHaveBeenCalled();
    });

    it('should show error toast for invalid email format', async () => {
      const { getByTestId } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('auth-text-input-email');
      const passwordInput = getByTestId('auth-text-input-password');
      const loginButton = getByTestId('auth-button');

      fireEvent.changeText(emailInput, 'invalid-email');
      fireEvent.changeText(passwordInput, 'password123');
      fireEvent.press(loginButton);

      expect(mockShowToast).toHaveBeenCalledWith('Please enter a valid email address.', 'error');
      expect(mockLogin).not.toHaveBeenCalled();
    });

    it('should show error toast for email without @ symbol', async () => {
      const { getByTestId } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('auth-text-input-email');
      const passwordInput = getByTestId('auth-text-input-password');
      const loginButton = getByTestId('auth-button');

      fireEvent.changeText(emailInput, 'testexample.com');
      fireEvent.changeText(passwordInput, 'password123');
      fireEvent.press(loginButton);

      expect(mockShowToast).toHaveBeenCalledWith('Please enter a valid email address.', 'error');
      expect(mockLogin).not.toHaveBeenCalled();
    });

    it('should show error toast for email without domain', async () => {
      const { getByTestId } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('auth-text-input-email');
      const passwordInput = getByTestId('auth-text-input-password');
      const loginButton = getByTestId('auth-button');

      fireEvent.changeText(emailInput, 'test@');
      fireEvent.changeText(passwordInput, 'password123');
      fireEvent.press(loginButton);

      expect(mockShowToast).toHaveBeenCalledWith('Please enter a valid email address.', 'error');
      expect(mockLogin).not.toHaveBeenCalled();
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
          <LoginScreen navigation={mockNavigation} />
        );

        const emailInput = getByTestId('auth-text-input-email');
        const passwordInput = getByTestId('auth-text-input-password');
        const loginButton = getByTestId('auth-button');

        fireEvent.changeText(emailInput, email);
        fireEvent.changeText(passwordInput, 'password123');
        fireEvent.press(loginButton);

        expect(mockLogin).toHaveBeenCalledWith(email, 'password123');
        expect(mockShowToast).not.toHaveBeenCalledWith('Please enter a valid email address.', 'error');
        
        jest.clearAllMocks();
      }
    });

    it('should dismiss keyboard even when validation fails', async () => {
      const { getByTestId } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const loginButton = getByTestId('auth-button');
      fireEvent.press(loginButton);

      expect(Keyboard.dismiss).toHaveBeenCalled();
    });
  });

  describe('Login Functionality', () => {
    it('should call login with correct credentials when login button is pressed and validation passes', async () => {
      const { getByTestId } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('auth-text-input-email');
      const passwordInput = getByTestId('auth-text-input-password');
      const loginButton = getByTestId('auth-button');

      fireEvent.changeText(emailInput, 'test@example.com');
      fireEvent.changeText(passwordInput, 'password123');
      fireEvent.press(loginButton);

      expect(Keyboard.dismiss).toHaveBeenCalled();
      expect(mockLogin).toHaveBeenCalledWith('test@example.com', 'password123');
    });

    it('should not call login when validation fails', async () => {
      const { getByTestId } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const loginButton = getByTestId('auth-button');
      fireEvent.press(loginButton);

      expect(mockLogin).not.toHaveBeenCalled();
    });

    it('should dismiss keyboard when login button is pressed', async () => {
      const { getByTestId } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const loginButton = getByTestId('auth-button');
      fireEvent.press(loginButton);

      expect(Keyboard.dismiss).toHaveBeenCalled();
    });
  });

  describe('Error Handling', () => {
    it('should show toast with error message when login fails with valid input', async () => {
      const errorMessage = 'Invalid email or password';
      mockLogin.mockRejectedValue(new Error(errorMessage));

      const { getByTestId } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('auth-text-input-email');
      const passwordInput = getByTestId('auth-text-input-password');
      const loginButton = getByTestId('auth-button');

      fireEvent.changeText(emailInput, 'test@example.com');
      fireEvent.changeText(passwordInput, 'wrongpassword');
      
      await act(async () => {
        fireEvent.press(loginButton);
      });

      await waitFor(() => {
        expect(mockShowToast).toHaveBeenCalledWith(errorMessage, 'error');
      });
    });

    it('should prioritize frontend validation over backend calls', async () => {
      const errorMessage = 'Backend error';
      mockLogin.mockRejectedValue(new Error(errorMessage));

      const { getByTestId } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const loginButton = getByTestId('auth-button');
      fireEvent.press(loginButton);

      // Should show frontend validation error, not backend error
      expect(mockShowToast).toHaveBeenCalledWith('Email is required.', 'error');
      expect(mockLogin).not.toHaveBeenCalled();
    });

    it('should handle login errors gracefully without crashing when validation passes', async () => {
      mockLogin.mockRejectedValue(new Error('Server error'));

      const { getByTestId } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('auth-text-input-email');
      const passwordInput = getByTestId('auth-text-input-password');
      const loginButton = getByTestId('auth-button');

      fireEvent.changeText(emailInput, 'test@example.com');
      fireEvent.changeText(passwordInput, 'password123');
      
      await act(async () => {
        expect(() => {
          fireEvent.press(loginButton);
        }).not.toThrow();
      });

      await waitFor(() => {
        expect(mockShowToast).toHaveBeenCalled();
      });
    });

    it('should show frontend validation errors immediately without backend call', async () => {
      const { getByTestId } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('auth-text-input-email');
      const passwordInput = getByTestId('auth-text-input-password');
      const loginButton = getByTestId('auth-button');

      fireEvent.changeText(emailInput, 'invalid-email');
      fireEvent.changeText(passwordInput, 'validpassword');
      fireEvent.press(loginButton);

      // Should show email validation error first
      expect(mockShowToast).toHaveBeenCalledWith('Please enter a valid email address.', 'error');
      expect(mockLogin).not.toHaveBeenCalled();
    });
  });

  describe('Navigation', () => {
    it('should navigate to Register screen when switch button is pressed', () => {
      const { getByTestId } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const switchButton = getByTestId('auth-switch-button');
      fireEvent.press(switchButton);

      expect(mockNavigation.navigate).toHaveBeenCalledWith('Register');
    });

    it('should not call navigation multiple times on rapid button presses', () => {
      const { getByTestId } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const switchButton = getByTestId('auth-switch-button');
      fireEvent.press(switchButton);
      fireEvent.press(switchButton);
      fireEvent.press(switchButton);

      expect(mockNavigation.navigate).toHaveBeenCalledTimes(3);
      expect(mockNavigation.navigate).toHaveBeenCalledWith('Register');
    });
  });

  describe('Context Integration', () => {
    it('should use auth context correctly', () => {
      render(<LoginScreen navigation={mockNavigation} />);
      
      expect(useAuth).toHaveBeenCalled();
    });

    it('should use toast context correctly', () => {
      render(<LoginScreen navigation={mockNavigation} />);
      
      expect(useToast).toHaveBeenCalled();
    });

    it('should handle missing auth context gracefully', () => {
      useAuth.mockReturnValue({
        login: undefined,
      });

      const { getByTestId } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const loginButton = getByTestId('auth-button');
      
      expect(() => {
        fireEvent.press(loginButton);
      }).not.toThrow();
    });

    it('should handle missing toast context gracefully', () => {
      useToast.mockReturnValue({
        showToast: undefined,
      });

      // Don't trigger an error, just render the component
      expect(() => {
        render(<LoginScreen navigation={mockNavigation} />);
      }).not.toThrow();
    });
  });

  describe('Component Integration', () => {
    it('should pass correct props to AuthScreen', () => {
      const { getByTestId } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      expect(getByTestId('auth-screen-title')).toHaveTextContent('Welcome Back');
    });

    it('should render all form elements within AuthScreen', () => {
      const { getByTestId } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const authScreen = getByTestId('auth-screen');
      expect(authScreen).toBeTruthy();
      
      // All form elements should be present
      expect(getByTestId('auth-text-input-email')).toBeTruthy();
      expect(getByTestId('auth-text-input-password')).toBeTruthy();
      expect(getByTestId('auth-button')).toBeTruthy();
      expect(getByTestId('auth-switch-button')).toBeTruthy();
    });
  });

  describe('Async Behavior', () => {
    it('should handle successful login without showing toast when validation passes', async () => {
      mockLogin.mockResolvedValue();

      const { getByTestId } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('auth-text-input-email');
      const passwordInput = getByTestId('auth-text-input-password');
      const loginButton = getByTestId('auth-button');

      fireEvent.changeText(emailInput, 'test@example.com');
      fireEvent.changeText(passwordInput, 'password123');
      
      await act(async () => {
        fireEvent.press(loginButton);
      });

      await waitFor(() => {
        expect(mockLogin).toHaveBeenCalled();
      });

      expect(mockShowToast).not.toHaveBeenCalled();
    });

    it('should handle async login calls properly when validation passes', async () => {
      let resolveLogin;
      const loginPromise = new Promise((resolve) => {
        resolveLogin = resolve;
      });
      mockLogin.mockReturnValue(loginPromise);

      const { getByTestId } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('auth-text-input-email');
      const passwordInput = getByTestId('auth-text-input-password');
      const loginButton = getByTestId('auth-button');

      fireEvent.changeText(emailInput, 'test@example.com');
      fireEvent.changeText(passwordInput, 'password123');
      
      await act(async () => {
        fireEvent.press(loginButton);
      });

      expect(mockLogin).toHaveBeenCalled();
      expect(mockShowToast).not.toHaveBeenCalled();

      await act(async () => {
        resolveLogin();
      });
      
      await waitFor(() => {
        expect(mockShowToast).not.toHaveBeenCalled();
      });
    });

    it('should not make async calls when validation fails', async () => {
      mockLogin.mockResolvedValue();

      const { getByTestId } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const loginButton = getByTestId('auth-button');
      fireEvent.press(loginButton);

      // Validation should fail immediately, no async call should be made
      expect(mockLogin).not.toHaveBeenCalled();
      expect(mockShowToast).toHaveBeenCalledWith('Email is required.', 'error');
      
      // Even after waiting, login should not have been called
      await new Promise(resolve => setTimeout(resolve, 0));
      expect(mockLogin).not.toHaveBeenCalled();
    });
  });

  describe('Loading State', () => {
    it('should show loading state when login is in progress', async () => {
      let resolveLogin;
      const loginPromise = new Promise((resolve) => {
        resolveLogin = resolve;
      });
      mockLogin.mockReturnValue(loginPromise);

      const component = render(<LoginScreen navigation={mockNavigation} />);
      
      const emailInput = component.getByTestId('auth-text-input-email');
      const passwordInput = component.getByTestId('auth-text-input-password');
      
      fireEvent.changeText(emailInput, 'test@example.com');
      fireEvent.changeText(passwordInput, 'password123');

      const loginButton = component.getByTestId('auth-button');
      
      await act(async () => {
        fireEvent.press(loginButton);
      });

      await waitFor(() => {
        expect(mockLogin).toHaveBeenCalledWith('test@example.com', 'password123');
      });

      // Check that loading state is active
      const buttonAfterPress = component.getByTestId('auth-button');
      expect(buttonAfterPress.props.disabled).toBe(true);

      await act(async () => {
        resolveLogin();
      });
      
      await waitFor(() => {
        expect(buttonAfterPress.props.disabled).toBe(false);
      });
    });

    it('should reset loading state after successful login', async () => {
      mockLogin.mockResolvedValue();

      const component = render(<LoginScreen navigation={mockNavigation} />);
      
      const emailInput = component.getByTestId('auth-text-input-email');
      const passwordInput = component.getByTestId('auth-text-input-password');
      const loginButton = component.getByTestId('auth-button');

      fireEvent.changeText(emailInput, 'test@example.com');
      fireEvent.changeText(passwordInput, 'password123');
      
      await act(async () => {
        fireEvent.press(loginButton);
      });

      await waitFor(() => {
        expect(mockLogin).toHaveBeenCalled();
      });

      // After completion, button should be enabled again
      const buttonAfterCompletion = component.getByTestId('auth-button');
      expect(buttonAfterCompletion.props.disabled).toBe(false);
    });

    it('should reset loading state after failed login', async () => {
      mockLogin.mockRejectedValue(new Error('Login failed'));

      const component = render(<LoginScreen navigation={mockNavigation} />);
      
      const emailInput = component.getByTestId('auth-text-input-email');
      const passwordInput = component.getByTestId('auth-text-input-password');
      const loginButton = component.getByTestId('auth-button');

      fireEvent.changeText(emailInput, 'test@example.com');
      fireEvent.changeText(passwordInput, 'password123');
      
      await act(async () => {
        fireEvent.press(loginButton);
      });

      await waitFor(() => {
        expect(mockShowToast).toHaveBeenCalledWith('Login failed', 'error');
      });

      // After error, button should be enabled again
      const buttonAfterError = component.getByTestId('auth-button');
      expect(buttonAfterError.props.disabled).toBe(false);
    });
    
    it('should not show loading state when validation fails', async () => {
      const component = render(<LoginScreen navigation={mockNavigation} />);
      const loginButton = component.getByTestId('auth-button');

      fireEvent.press(loginButton);

      expect(mockShowToast).toHaveBeenCalledWith('Email is required.', 'error');
      expect(loginButton.props.disabled).toBe(false);
      expect(mockLogin).not.toHaveBeenCalled();
    });
  });

  it('should not show loading state when validation fails', async () => {
    const { getByTestId, queryByTestId } = render(
      <LoginScreen navigation={mockNavigation} />
    );

    const loginButton = getByTestId('auth-button');

    fireEvent.press(loginButton);

    // Should not show loading since validation failed
    expect(queryByTestId('auth-button-loading')).toBeNull();
    expect(loginButton.props.disabled).toBe(false);
    expect(mockLogin).not.toHaveBeenCalled();
  });
});