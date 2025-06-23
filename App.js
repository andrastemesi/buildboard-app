import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';
import { BuildLogProvider } from './src/context/BuildLogContext';

export default function App() {
  return (
    <BuildLogProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </BuildLogProvider>
  );
}
