import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';
import { BuildLogProvider } from './src/context/BuildLogContext';
import { AuthProvider } from './src/context/AuthContext';

export default function App() {
  return (
    <AuthProvider>
      <BuildLogProvider>
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </BuildLogProvider>
    </AuthProvider>
  );
}
