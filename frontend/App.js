import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import { BuildLogProvider } from './src/context/BuildLogContext';
import { AuthProvider } from './src/context/AuthContext';
import { ToastProvider } from './src/context/ToastContext';

export default function App() {
  return (
    <SafeAreaProvider>
      <ToastProvider>
        <AuthProvider>
          <BuildLogProvider>
            <NavigationContainer>
              <AppNavigator />
            </NavigationContainer>
          </BuildLogProvider>
        </AuthProvider>
      </ToastProvider>
    </SafeAreaProvider>
  );
}
