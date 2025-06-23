import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text, View } from 'react-native';
import BuildLogListScreen from '../screens/BuildLog/BuildLogListScreen';
import BuildLogDetailScreen from '../screens/BuildLog/BuildLogDetailScreen';
import BuildLogEditScreen from '../screens/BuildLog/BuildLogEditScreen';
import GalleryScreen from '../screens/Gallery/GalleryScreen';
import ShareToRedditScreen from '../screens/Share/ShareToRedditScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function BuildLogStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="BuildLogList" 
        component={BuildLogListScreen} 
        options={{ 
          title: 'My Keebs',
          headerShown: false,
        }} 
      />
      <Stack.Screen 
        name="BuildLogDetail" 
        component={BuildLogDetailScreen} 
        options={{ 
          title: 'Build Details',
          headerBackTitle: 'Back',
        }} 
      />
      <Stack.Screen 
        name="BuildLogEdit" 
        component={BuildLogEditScreen} 
        options={{ 
          title: 'Edit Build',
          headerBackTitle: 'Cancel',
        }} 
      />
      <Stack.Screen 
        name="ShareToReddit" 
        component={ShareToRedditScreen} 
        options={{ 
          title: 'Share to Reddit',
          headerBackTitle: 'Back',
        }} 
      />
    </Stack.Navigator>
  );
}

function GalleryStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="Gallery" 
        component={GalleryScreen} 
        options={{ 
          title: 'Gallery',
          headerShown: false,
        }} 
      />
      <Stack.Screen 
        name="BuildLogDetail" 
        component={BuildLogDetailScreen} 
        options={{ 
          title: 'Build Details',
          headerBackTitle: 'Back',
        }} 
      />
      <Stack.Screen 
        name="BuildLogEdit" 
        component={BuildLogEditScreen} 
        options={{ 
          title: 'Edit Build',
          headerBackTitle: 'Cancel',
        }} 
      />
      <Stack.Screen 
        name="ShareToReddit" 
        component={ShareToRedditScreen} 
        options={{ 
          title: 'Share to Reddit',
          headerBackTitle: 'Back',
        }} 
      />
    </Stack.Navigator>
  );
}

function TabIcon({ focused, title }) {
  return (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ 
        fontSize: 12, 
        color: focused ? '#007AFF' : '#666',
        fontWeight: focused ? '600' : '400',
      }}>
        {title}
      </Text>
    </View>
  );
}

export default function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#666',
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopWidth: 1,
          borderTopColor: '#e9ecef',
          paddingBottom: 8,
          paddingTop: 8,
          height: 60,
        },
        headerShown: false,
      }}
    >
      <Tab.Screen 
        name="BuildLogStack" 
        component={BuildLogStack}
        options={{
          title: 'Builds',
          tabBarIcon: ({ focused }) => <TabIcon focused={focused} title="Builds" />,
        }}
      />
      <Tab.Screen 
        name="GalleryStack" 
        component={GalleryStack}
        options={{
          title: 'Gallery',
          tabBarIcon: ({ focused }) => <TabIcon focused={focused} title="Gallery" />,
        }}
      />
    </Tab.Navigator>
  );
} 