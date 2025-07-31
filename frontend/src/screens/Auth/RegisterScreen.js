import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import AuthScreen from '../../components/Auth/AuthScreen';
import AuthTextInput from '../../components/Auth/AuthTextInput';
import AuthButton from '../../components/Auth/AuthButton';
import AuthSwitchButton from '../../components/Auth/AuthSwitchButton';
import { Keyboard } from 'react-native';

const RegisterScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { register } = useAuth();
  const { showToast } = useToast();

  const handleRegister = async () => {
    Keyboard.dismiss();
    try {
      await register(email, password);
      showToast('Welcome to Buildboard!', 'success');
    } catch (error) {
      showToast(error.message, 'error');
    }
  };

  return (
    <AuthScreen title="Create Account">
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
      <AuthButton title="Register" onPress={handleRegister} />
      <AuthSwitchButton
        title="Already have an account? Login"
        onPress={() => navigation.navigate('Login')}
      />
    </AuthScreen>
  );
};

export default RegisterScreen;
