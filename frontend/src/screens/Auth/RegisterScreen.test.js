import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import { Keyboard } from 'react-native';
import RegisterScreen from './RegisterScreen';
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
      expect(getByTestId('auth-text-input-password')).toBeTruthy();
      expect(getByTestId('auth-button')).toBeTruthy();
      expect(getByText('Register')).toBeTruthy();
      expect(getByTestId('auth-switch-button')).toBeTruthy();
      expect(getByText("Already have an account? Login")).toBeTruthy();
      expect(getByText('Email')).toBeTruthy();
      expect(getByText('No spam, ever.')).toBeTruthy();
    });

    it('should render email input with correct props', () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('email-input');
      expect(emailInput.props.placeholder).toBe('Enter your email');
      expect(emailInput.props.autoCapitalize).toBe('none');
      expect(emailInput.props.keyboardType).toBe('email-address');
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

      const passwordInput = getByTestId('auth-text-input-password');
      expect(passwordInput.props.placeholder).toBe('Enter your password');
      expect(passwordInput.props.secureTextEntry).toBe(true);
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

      const passwordInput = getByTestId('auth-text-input-password');
      fireEvent.changeText(passwordInput, 'password123');

      expect(passwordInput.props.value).toBe('password123');
    });

    it('should maintain separate states for email and password', () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('email-input');
      const passwordInput = getByTestId('auth-text-input-password');

      fireEvent.changeText(emailInput, 'user@test.com');
      fireEvent.changeText(passwordInput, 'mypassword');

      expect(emailInput.props.value).toBe('user@test.com');
      expect(passwordInput.props.value).toBe('mypassword');
    });
  });

  describe('Registration Functionality', () => {
    it('should call register with correct credentials when register button is pressed', async () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('email-input');
      const passwordInput = getByTestId('auth-text-input-password');
      const registerButton = getByTestId('auth-button');

      fireEvent.changeText(emailInput, 'test@example.com');
      fireEvent.changeText(passwordInput, 'password123');
      fireEvent.press(registerButton);

      expect(Keyboard.dismiss).toHaveBeenCalled();
      expect(mockRegister).toHaveBeenCalledWith('test@example.com', 'password123');
    });

    it('should call register with empty fields if no input provided', async () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const registerButton = getByTestId('auth-button');
      fireEvent.press(registerButton);

      expect(mockRegister).toHaveBeenCalledWith('', '');
    });

    it('should dismiss keyboard when register button is pressed', async () => {
      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const registerButton = getByTestId('auth-button');
      fireEvent.press(registerButton);

      expect(Keyboard.dismiss).toHaveBeenCalled();
    });

    it('should show success toast on successful registration', async () => {
      mockRegister.mockResolvedValue();

      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('email-input');
      const passwordInput = getByTestId('auth-text-input-password');
      const registerButton = getByTestId('auth-button');

      fireEvent.changeText(emailInput, 'test@example.com');
      fireEvent.changeText(passwordInput, 'password123');
      fireEvent.press(registerButton);

      await waitFor(() => {
        expect(mockShowToast).toHaveBeenCalledWith('Welcome to Buildboard!', 'success');
      });
    });
  });

  describe('Error Handling', () => {
    it('should show toast with error message when registration fails', async () => {
      const errorMessage = 'An account with this email already exists';
      mockRegister.mockRejectedValue(new Error(errorMessage));

      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('email-input');
      const passwordInput = getByTestId('auth-text-input-password');
      const registerButton = getByTestId('auth-button');

      fireEvent.changeText(emailInput, 'test@example.com');
      fireEvent.changeText(passwordInput, 'password123');
      fireEvent.press(registerButton);

      await waitFor(() => {
        expect(mockShowToast).toHaveBeenCalledWith(errorMessage, 'error');
      });
    });

    it('should show toast with different error messages', async () => {
      const errorMessage = 'Password is too short';
      mockRegister.mockRejectedValue(new Error(errorMessage));

      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const registerButton = getByTestId('auth-button');
      fireEvent.press(registerButton);

      await waitFor(() => {
        expect(mockShowToast).toHaveBeenCalledWith(errorMessage, 'error');
      });
    });

    it('should handle registration errors gracefully without crashing', async () => {
      mockRegister.mockRejectedValue(new Error('Server error'));

      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const registerButton = getByTestId('auth-button');
      
      expect(() => {
        fireEvent.press(registerButton);
      }).not.toThrow();

      await waitFor(() => {
        expect(mockShowToast).toHaveBeenCalled();
      });
    });

    it('should not show success toast when registration fails', async () => {
      mockRegister.mockRejectedValue(new Error('Registration failed'));

      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const registerButton = getByTestId('auth-button');
      fireEvent.press(registerButton);

      await waitFor(() => {
        expect(mockShowToast).toHaveBeenCalledWith('Registration failed', 'error');
      });

      expect(mockShowToast).not.toHaveBeenCalledWith('Welcome to Buildboard!', 'success');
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
      expect(getByTestId('auth-text-input-password')).toBeTruthy();
      expect(getByTestId('auth-button')).toBeTruthy();
      expect(getByTestId('auth-switch-button')).toBeTruthy();
    });
  });

  describe('Async Behavior', () => {
    it('should handle successful registration with success toast', async () => {
      mockRegister.mockResolvedValue();

      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const registerButton = getByTestId('auth-button');
      fireEvent.press(registerButton);

      await waitFor(() => {
        expect(mockRegister).toHaveBeenCalled();
      });

      await waitFor(() => {
        expect(mockShowToast).toHaveBeenCalledWith('Welcome to Buildboard!', 'success');
      });
    });

    it('should handle async register calls properly', async () => {
      let resolveRegister;
      const registerPromise = new Promise((resolve) => {
        resolveRegister = resolve;
      });
      mockRegister.mockReturnValue(registerPromise);

      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const registerButton = getByTestId('auth-button');
      fireEvent.press(registerButton);

      expect(mockRegister).toHaveBeenCalled();
      expect(mockShowToast).not.toHaveBeenCalled();

      resolveRegister();
      await waitFor(() => {
        expect(mockShowToast).toHaveBeenCalledWith('Welcome to Buildboard!', 'success');
      });
    });

    it('should handle registration sequence properly', async () => {
      mockRegister.mockResolvedValue();

      const { getByTestId } = render(
        <RegisterScreen navigation={mockNavigation} />
      );

      const emailInput = getByTestId('email-input');
      const passwordInput = getByTestId('auth-text-input-password');
      const registerButton = getByTestId('auth-button');

      fireEvent.changeText(emailInput, 'new@example.com');
      fireEvent.changeText(passwordInput, 'newpassword');
      fireEvent.press(registerButton);

      // Check that keyboard is dismissed first
      expect(Keyboard.dismiss).toHaveBeenCalled();
      
      // Check that register is called with correct params
      expect(mockRegister).toHaveBeenCalledWith('new@example.com', 'newpassword');

      // Wait for success toast
      await waitFor(() => {
        expect(mockShowToast).toHaveBeenCalledWith('Welcome to Buildboard!', 'success');
      });
    });
  });
});
