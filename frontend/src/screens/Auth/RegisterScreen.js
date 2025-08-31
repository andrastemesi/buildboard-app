import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Linking, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import AuthScreen from '../../components/Auth/AuthScreen';
import AuthTextInput from '../../components/Auth/AuthTextInput';
import AuthButton from '../../components/Auth/AuthButton';
import AuthSwitchButton from '../../components/Auth/AuthSwitchButton';
import { Keyboard } from 'react-native';
import { colors, typography, spacing, borderRadius } from '../../constants/theme';

const { height: screenHeight } = Dimensions.get('window');

const RegisterScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { register } = useAuth();
  const { showToast } = useToast();

  const openPrivacyPolicy = () => {
    Linking.openURL('https://keebuilder.notion.site/ebd/257397c1cfd980d1926acad436c4db75');
  };

  const openTermsOfService = () => {
    Linking.openURL('https://keebuilder.notion.site/ebd/257397c1cfd980638fa4e0d2e0ad1342');
  };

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
    <View style={styles.screenContainer}>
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
            maxLength={254}
          />
        </View>
        <View style={styles.passwordContainer}>
          <View style={styles.passwordLabelContainer}>
            <Text style={styles.passwordLabel}>Password</Text>
            <TouchableOpacity
              testID="password-toggle-button"
              style={[styles.eyeButton, { opacity: isLoading ? 0.5 : 1 }]}
              onPress={() => setShowPassword(!showPassword)}
              disabled={isLoading}
            >
              <Ionicons 
                name={showPassword ? 'eye' : 'eye-off'} 
                size={16} 
                color={colors.textSecondary} 
              />
            </TouchableOpacity>
          </View>
          <TextInput
            testID="password-input"
            style={[styles.passwordInput, isLoading && styles.disabledInput]}
            placeholder="Enter your password"
            placeholderTextColor={colors.textTertiary}
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            autoCapitalize="none"
            keyboardType="default"
            editable={!isLoading}
            maxLength={128}
          />
        </View>
        <AuthButton 
          title="Register" 
          onPress={handleRegister} 
          loading={isLoading}
          disabled={isLoading}
        />
        <Text style={styles.termsText}>
          By signing up, you agree to our{' '}
          <Text style={styles.linkText} onPress={openTermsOfService}>Terms of Service</Text> and{' '}
          <Text style={styles.linkText} onPress={openPrivacyPolicy}>Privacy Policy</Text>.
        </Text>
      </AuthScreen>
      <View style={styles.switchButtonContainer}>
        <AuthSwitchButton
          title="Already have an account? Login"
          onPress={() => navigation.navigate('Login')}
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
  termsText: {
    ...typography.caption,
    color: colors.textTertiary,
    textAlign: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.md,
    opacity: 0.8,
  },
  linkText: {
    color: colors.primary,
    textDecorationLine: 'underline',
  },
  passwordContainer: {
    marginBottom: spacing.md,
  },
  passwordLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  passwordLabel: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginRight: spacing.sm,
  },
  passwordInput: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    ...typography.body,
    color: colors.textPrimary,
    borderWidth: 1,
    borderColor: colors.border,
  },
  eyeButton: {
    padding: 0,
  },
});

export default RegisterScreen;
