import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text, View, ActivityIndicator, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';
import BuildLogListScreen from '../screens/BuildLog/BuildLogListScreen';
import BuildLogDetailScreen from '../screens/BuildLog/BuildLogDetailScreen';
import BuildLogStep1Screen from '../screens/BuildLog/BuildLogStep1Screen';
import BuildLogStep2Screen from '../screens/BuildLog/BuildLogStep2Screen';
import BuildLogStep3Screen from '../screens/BuildLog/BuildLogStep3Screen';
import GalleryScreen from '../screens/Gallery/GalleryScreen';
import ShareToRedditScreen from '../screens/Share/ShareToRedditScreen';
import UserProfileScreen from '../screens/Users/UserProfileScreen';
import LoginScreen from '../screens/Auth/LoginScreen';
import RegisterScreen from '../screens/Auth/RegisterScreen';
import SettingsScreen from '../screens/Settings/SettingsScreen';
import ReviewsScreen from '../screens/Reviews/ReviewsScreen';
import NewsScreen from '../screens/NewsScreen';
import { colors, typography } from '../constants/theme';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const AuthStack = createNativeStackNavigator();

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
        options={({ route }) => ({
          title: 'Build Details',
          headerBackTitle: 'Back',
          headerRight: () => route.params?.showReportButton ? (
            <TouchableOpacity
              onPress={route.params?.onReport}
              style={{ marginRight: 8 }}
              activeOpacity={0.7}
              testID="report-build-button"
            >
              <Ionicons 
                name="flag-outline" 
                size={22} 
                color={colors.error} 
              />
            </TouchableOpacity>
          ) : null,
        })}
      />
      <Stack.Screen 
        name="UserProfile" 
        component={UserProfileScreen} 
        options={{ 
          title: 'User Profile',
          headerBackTitle: 'Back',
        }} 
      />
      <Stack.Screen 
        name="BuildLogStep1" 
        component={BuildLogStep1Screen} 
        options={{ 
          title: 'New Build - Core',
          headerBackTitle: 'Cancel',
          headerStyle: {
            backgroundColor: colors.surface,
            borderBottomWidth: 6,
            borderBottomColor: colors.primary,
            shadowColor: colors.primary,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.5,
            shadowRadius: 8,
            elevation: 8,
          },
        }} 
      />
      <Stack.Screen 
        name="BuildLogStep2" 
        component={BuildLogStep2Screen} 
        options={{ 
          title: 'New Build - Details',
          headerBackTitle: 'Back',
          headerStyle: {
            backgroundColor: colors.surface,
            borderBottomWidth: 6,
            borderBottomColor: colors.primary,
            shadowColor: colors.primary,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.5,
            shadowRadius: 8,
            elevation: 8,
          },
        }} 
      />
      <Stack.Screen 
        name="BuildLogStep3" 
        component={BuildLogStep3Screen} 
        options={{ 
          title: 'New Build - Tags',
          headerBackTitle: 'Back',
          headerStyle: {
            backgroundColor: colors.surface,
            borderBottomWidth: 6,
            borderBottomColor: colors.primary,
          },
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
        options={({ route }) => ({
          title: 'Build Details',
          headerBackTitle: 'Back',
          headerRight: () => route.params?.showReportButton ? (
            <TouchableOpacity
              onPress={route.params?.onReport}
              style={{ marginRight: 8 }}
              activeOpacity={0.7}
              testID="report-build-button"
            >
              <Ionicons 
                name="flag-outline" 
                size={22} 
                color={colors.error} 
              />
            </TouchableOpacity>
          ) : null,
        })}
      />
      <Stack.Screen 
        name="UserProfile" 
        component={UserProfileScreen} 
        options={{ 
          title: 'User Profile',
          headerBackTitle: 'Back',
        }} 
      />
      <Stack.Screen 
        name="BuildLogStep1" 
        component={BuildLogStep1Screen} 
        options={{ 
          title: 'New Build - Core',
          headerBackTitle: 'Cancel',
          headerStyle: {
            backgroundColor: colors.surface,
            borderBottomWidth: 6,
            borderBottomColor: colors.primary,
            shadowColor: colors.primary,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.5,
            shadowRadius: 8,
            elevation: 8,
          },
        }} 
      />
      <Stack.Screen 
        name="BuildLogStep2" 
        component={BuildLogStep2Screen} 
        options={{ 
          title: 'New Build - Details',
          headerBackTitle: 'Back',
          headerStyle: {
            backgroundColor: colors.surface,
            borderBottomWidth: 6,
            borderBottomColor: colors.primary,
            shadowColor: colors.primary,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.5,
            shadowRadius: 8,
            elevation: 8,
          },
        }} 
      />
      <Stack.Screen 
        name="BuildLogStep3" 
        component={BuildLogStep3Screen} 
        options={{ 
          title: 'New Build - Tags',
          headerBackTitle: 'Back',
          headerStyle: {
            backgroundColor: colors.surface,
            borderBottomWidth: 6,
            borderBottomColor: colors.primary,
          },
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

function NewsStack() {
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
        name="News" 
        component={NewsScreen} 
        options={{ 
          title: 'Keyboard News',
          headerShown: false,
        }} 
      />
      <Stack.Screen 
        name="BuildLogDetail" 
        component={BuildLogDetailScreen} 
        options={({ route }) => ({
          title: 'Build Details',
          headerBackTitle: 'Back',
          headerRight: () => route.params?.showReportButton ? (
            <TouchableOpacity
              onPress={route.params?.onReport}
              style={{ marginRight: 8 }}
              activeOpacity={0.7}
              testID="report-build-button"
            >
              <Ionicons 
                name="flag-outline" 
                size={22} 
                color={colors.error} 
              />
            </TouchableOpacity>
          ) : null,
        })}
      />
      <Stack.Screen 
        name="UserProfile" 
        component={UserProfileScreen} 
        options={{ 
          title: 'User Profile',
          headerBackTitle: 'Back',
        }} 
      />
    </Stack.Navigator>
  );
}

function AuthNavigator() {
    return (
        <AuthStack.Navigator screenOptions={{ headerShown: false }}>
            <AuthStack.Screen name="Login" component={LoginScreen} />
            <AuthStack.Screen name="Register" component={RegisterScreen} />
        </AuthStack.Navigator>
    )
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
  const { isAuthenticated, loading } = useAuth();
  const insets = useSafeAreaInsets();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return isAuthenticated ? (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textTertiary,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopWidth: 1,
          borderTopColor: colors.border,
          paddingBottom: Math.max(insets.bottom, 10),
          paddingTop: 6,
          height: 60 + Math.max(insets.bottom - 10, 0),
        },
        tabBarLabelStyle: {
          display: 'none',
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
      <Tab.Screen 
        name="Reviews" 
        component={ReviewsScreen}
        options={{
          title: 'Reviews',
          tabBarIcon: ({ focused }) => (
            <TabIcon 
              focused={focused} 
              iconName={focused ? 'star' : 'star-outline'} 
              label="Reviews" 
            />
          ),
        }}
      />
      <Tab.Screen 
        name="NewsStack" 
        component={NewsStack}
        options={{
          title: 'ICs',
          tabBarIcon: ({ focused }) => (
            <TabIcon 
              focused={focused} 
              iconName={focused ? 'layers' : 'layers-outline'} 
              label="ICs" 
            />
          ),
        }}
      />
      <Tab.Screen 
        name="Settings" 
        component={SettingsScreen}
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused }) => (
            <TabIcon 
              focused={focused} 
              iconName={focused ? 'person-circle' : 'person-circle-outline'} 
              label="Profile" 
            />
          ),
        }}
      />
    </Tab.Navigator>
  ) : <AuthNavigator />;
}
