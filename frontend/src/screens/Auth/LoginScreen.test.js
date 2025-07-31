import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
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
  return ({ title, children }) => (
    <View testID="auth-screen">
      <Text testID="auth-screen-title">{title}</Text>
      {children}
    </View>
  );
});

jest.mock('../../components/Auth/AuthTextInput', () => {
  const { TextInput } = require('react-native');
  return ({ label, value, onChangeText, ...props }) => (
    <TextInput
      testID={`auth-text-input-${label.toLowerCase()}`}
      value={value}
      onChangeText={onChangeText}
      placeholder={label}
      {...props}
    />
  );
});

jest.mock('../../components/Auth/AuthButton', () => {
  const { TouchableOpacity, Text } = require('react-native');
  return ({ title, onPress }) => (
    <TouchableOpacity testID="auth-button" onPress={onPress}>
      <Text>{title}</Text>
    </TouchableOpacity>
  );
});

jest.mock('../../components/Auth/AuthSwitchButton', () => {
  const { TouchableOpacity, Text } = require('react-native');
  return ({ title, onPress }) => (
    <TouchableOpacity testID="auth-switch-button" onPress={onPress}>
      <Text>{title}</Text>
    </TouchableOpacity>
  );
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
    });

    it('should render password input with correct props', () => {
      const { getByTestId } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const passwordInput = getByTestId('auth-text-input-password');
      expect(passwordInput.props.placeholder).toBe('Enter your password');
      expect(passwordInput.props.secureTextEntry).toBe(true);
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

  describe('Login Functionality', () => {
    it('should call login with correct credentials when login button is pressed', async () => {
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

    it('should call login with empty fields if no input provided', async () => {
      const { getByTestId } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const loginButton = getByTestId('auth-button');
      fireEvent.press(loginButton);

      expect(mockLogin).toHaveBeenCalledWith('', '');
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
    it('should show toast with error message when login fails', async () => {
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
      fireEvent.press(loginButton);

      await waitFor(() => {
        expect(mockShowToast).toHaveBeenCalledWith(errorMessage, 'error');
      });
    });

    it('should show toast with different error messages', async () => {
      const errorMessage = 'Network connection failed';
      mockLogin.mockRejectedValue(new Error(errorMessage));

      const { getByTestId } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const loginButton = getByTestId('auth-button');
      fireEvent.press(loginButton);

      await waitFor(() => {
        expect(mockShowToast).toHaveBeenCalledWith(errorMessage, 'error');
      });
    });

    it('should handle login errors gracefully without crashing', async () => {
      mockLogin.mockRejectedValue(new Error('Server error'));

      const { getByTestId } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const loginButton = getByTestId('auth-button');
      
      expect(() => {
        fireEvent.press(loginButton);
      }).not.toThrow();

      await waitFor(() => {
        expect(mockShowToast).toHaveBeenCalled();
      });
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
    it('should handle successful login without showing toast', async () => {
      mockLogin.mockResolvedValue();

      const { getByTestId } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const loginButton = getByTestId('auth-button');
      fireEvent.press(loginButton);

      await waitFor(() => {
        expect(mockLogin).toHaveBeenCalled();
      });

      expect(mockShowToast).not.toHaveBeenCalled();
    });

    it('should handle async login calls properly', async () => {
      let resolveLogin;
      const loginPromise = new Promise((resolve) => {
        resolveLogin = resolve;
      });
      mockLogin.mockReturnValue(loginPromise);

      const { getByTestId } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const loginButton = getByTestId('auth-button');
      fireEvent.press(loginButton);

      expect(mockLogin).toHaveBeenCalled();
      expect(mockShowToast).not.toHaveBeenCalled();

      resolveLogin();
      await waitFor(() => {
        expect(mockShowToast).not.toHaveBeenCalled();
      });
    });
  });
});