import React, { useState } from 'react';
import { Keyboard, View, StyleSheet, Dimensions } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import AuthScreen from '../../components/Auth/AuthScreen';
import AuthTextInput from '../../components/Auth/AuthTextInput';
import AuthButton from '../../components/Auth/AuthButton';
import AuthSwitchButton from '../../components/Auth/AuthSwitchButton';
import { spacing } from '../../constants/theme';

const { height: screenHeight } = Dimensions.get('window');

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const { showToast } = useToast();

  const validateInput = () => {
    if (!email.trim()) {
      showToast('Email is required.', 'error');
      return false;
    }
    
    if (!password.trim()) {
      showToast('Password is required.', 'error');
      return false;
    }
    
    // Basic email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showToast('Please enter a valid email address.', 'error');
      return false;
    }
    
    return true;
  };

  const handleLogin = async () => {
    Keyboard.dismiss();
    
    // Validate input before making backend call
    if (!validateInput()) {
      return;
    }
    
    setIsLoading(true);
    
    try {
      await login(email, password);
    } catch (error) {
      showToast(error.message, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.screenContainer}>
      <AuthScreen title="Welcome Back">
        <AuthTextInput
          label="Email"
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          disabled={isLoading}
          maxLength={254}
        />
        <AuthTextInput
          label="Password"
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoCapitalize="none"
          keyboardType="default"
          disabled={isLoading}
          maxLength={128}
        />
        <AuthButton 
          title="Login" 
          onPress={handleLogin} 
          loading={isLoading}
          disabled={isLoading}
        />
        <View style={styles.spacer} />
      </AuthScreen>
      <View style={styles.switchButtonContainer}>
        <AuthSwitchButton
          title="Don't have an account? Register"
          onPress={() => navigation.navigate('Register')}
          disabled={isLoading}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
  },
  switchButtonContainer: {
    position: 'absolute',
    bottom: screenHeight * 0.27,
    left: spacing.lg,
    right: spacing.lg,
  },
  spacer: {
    height: 56,
  },
});

export default LoginScreen;
