import React, { useState } from 'react';
import { Keyboard } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import AuthScreen from '../../components/Auth/AuthScreen';
import AuthTextInput from '../../components/Auth/AuthTextInput';
import AuthButton from '../../components/Auth/AuthButton';
import AuthSwitchButton from '../../components/Auth/AuthSwitchButton';

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const { showToast } = useToast();

  const handleLogin = async () => {
    Keyboard.dismiss();
    try {
      await login(email, password);
    } catch (error) {
      showToast(error.message, 'error');
    }
  };

  return (
    <AuthScreen title="Welcome Back">
      <AuthTextInput
        label="Email"
        placeholder="Enter your email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <AuthTextInput
        label="Password"
        placeholder="Enter your password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        autoCapitalize="none"
      />
      <AuthButton title="Login" onPress={handleLogin} />
      <AuthSwitchButton
        title="Don't have an account? Register"
        onPress={() => navigation.navigate('Register')}
      />
    </AuthScreen>
  );
};

export default LoginScreen;
