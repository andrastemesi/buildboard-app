import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import BuildLogListScreen from '../screens/BuildLog/BuildLogListScreen';
import BuildLogDetailScreen from '../screens/BuildLog/BuildLogDetailScreen';
import BuildLogEditScreen from '../screens/BuildLog/BuildLogEditScreen';
import GalleryScreen from '../screens/Gallery/GalleryScreen';
import ShareToRedditScreen from '../screens/Share/ShareToRedditScreen';
import { colors, typography } from '../constants/theme';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function BuildLogStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.surface,
        },
        headerTintColor: colors.textPrimary,
        headerTitleStyle: {
          ...typography.h4,
          color: colors.textPrimary,
        },
        headerShadowVisible: false,
      }}
    >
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
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.surface,
        },
        headerTintColor: colors.textPrimary,
        headerTitleStyle: {
          ...typography.h4,
          color: colors.textPrimary,
        },
        headerShadowVisible: false,
      }}
    >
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

function TabIcon({ focused, iconName, label }) {
  return (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <Ionicons 
        name={iconName} 
        size={24} 
        color={focused ? colors.primary : colors.textTertiary} 
      />
      <Text style={{ 
        ...typography.caption,
        color: focused ? colors.primary : colors.textTertiary,
        fontWeight: focused ? '600' : '400',
        marginTop: 2,
      }}>
        {label}
      </Text>
    </View>
  );
}

export default function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textTertiary,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopWidth: 1,
          borderTopColor: colors.border,
          paddingBottom: 8,
          paddingTop: 8,
          height: 70,
        },
        tabBarLabelStyle: {
          display: 'none', // Hide default labels since we're using custom ones
        },
        headerShown: false,
      }}
    >
      <Tab.Screen 
        name="BuildLogStack" 
        component={BuildLogStack}
        options={{
          title: 'Builds',
          tabBarIcon: ({ focused }) => (
            <TabIcon 
              focused={focused} 
              iconName={focused ? 'list' : 'list-outline'} 
              label="Builds" 
            />
          ),
        }}
      />
      <Tab.Screen 
        name="GalleryStack" 
        component={GalleryStack}
        options={{
          title: 'Gallery',
          tabBarIcon: ({ focused }) => (
            <TabIcon 
              focused={focused} 
              iconName={focused ? 'grid' : 'grid-outline'} 
              label="Gallery" 
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
} 