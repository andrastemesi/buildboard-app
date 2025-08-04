import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import AuthScreen from '../../components/Auth/AuthScreen';
import AuthTextInput from '../../components/Auth/AuthTextInput';
import AuthButton from '../../components/Auth/AuthButton';
import AuthSwitchButton from '../../components/Auth/AuthSwitchButton';
import { Keyboard } from 'react-native';
import { colors, typography, spacing, borderRadius } from '../../constants/theme';

const RegisterScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { register } = useAuth();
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
    
    // Password length validation
    if (password.length < 8) {
      showToast('Password must be at least 8 characters long.', 'error');
      return false;
    }
    
    return true;
  };

  const handleRegister = async () => {
    Keyboard.dismiss();
    
    // Validate input before making backend call
    if (!validateInput()) {
      return;
    }
    
    setIsLoading(true);
    
    try {
      await register(email, password);
      showToast('Welcome to Keebuilder!', 'success');
    } catch (error) {
      showToast(error.message, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const EmailLabel = () => (
    <View style={styles.emailLabelContainer}>
      <Text style={styles.emailLabel}>Email</Text>
      <Text style={styles.noSpamText}>No spam, ever.</Text>
    </View>
  );

  return (
    <AuthScreen title="Create Account">
      <View style={styles.emailContainer}>
        <EmailLabel />
        <TextInput
          testID="email-input"
          style={[styles.emailInput, isLoading && styles.disabledInput]}
          placeholder="Enter your email"
          placeholderTextColor={colors.textTertiary}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          editable={!isLoading}
        />
      </View>
      <AuthTextInput
        label="Password"
        placeholder="Enter your password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        autoCapitalize="none"
        disabled={isLoading}
      />
      <AuthButton 
        title="Register" 
        onPress={handleRegister} 
        loading={isLoading}
        disabled={isLoading}
      />
      <AuthSwitchButton
        title="Already have an account? Login"
        onPress={() => navigation.navigate('Login')}
        disabled={isLoading}
      />
    </AuthScreen>
  );
};

const styles = StyleSheet.create({
  emailContainer: {
    marginBottom: spacing.md,
  },
  emailLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  emailInput: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    ...typography.body,
    color: colors.textPrimary,
    borderWidth: 1,
    borderColor: colors.border,
  },
  disabledInput: {
    opacity: 0.6,
    backgroundColor: colors.backgroundSecondary,
  },
  emailLabel: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginRight: spacing.sm,
  },
  noSpamText: {
    ...typography.caption,
    color: colors.textTertiary,
    fontWeight: '400',
    fontStyle: 'italic',
    opacity: 0.9,
  },
});

export default RegisterScreen;
