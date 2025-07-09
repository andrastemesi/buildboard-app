import React, { useState } from 'react';
import { Alert } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import AuthScreen from '../../components/Auth/AuthScreen';
import AuthTextInput from '../../components/Auth/AuthTextInput';
import AuthButton from '../../components/Auth/AuthButton';
import AuthSwitchButton from '../../components/Auth/AuthSwitchButton';

const RegisterScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { register } = useAuth();

  const handleRegister = async () => {
    try {
      await register(email, password);
      Alert.alert('Success', 'You can now log in.', [
        { text: 'OK', onPress: () => navigation.navigate('Login') },
      ]);
    } catch (error) {
      Alert.alert('Registration Failed', error.message);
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
