import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';
import { BuildLogProvider } from './src/context/BuildLogContext';
import { AuthProvider } from './src/context/AuthContext';
import { ToastProvider } from './src/context/ToastContext';

export default function App() {
  return (
    <AuthProvider>
      <BuildLogProvider>
        <ToastProvider>
          <NavigationContainer>
            <AppNavigator />
          </NavigationContainer>
        </ToastProvider>
      </BuildLogProvider>
    </AuthProvider>
  );
}
