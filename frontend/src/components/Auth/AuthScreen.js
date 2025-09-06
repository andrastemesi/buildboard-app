import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, Image, Dimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, typography, spacing } from '../../constants/theme';

const { height: screenHeight } = Dimensions.get('window');

const AuthScreen = ({ title, children, bottomContent }) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <LinearGradient
        colors={colors.gradientBackground}
        style={styles.gradient}
      >
        <View style={styles.container} testID="auth-screen">
          <View style={styles.content}>
            <Text style={styles.title} testID="auth-screen-title">{title}</Text>
            {children}
          </View>
          <View style={styles.bottomSection} testID="auth-bottom-section">
            {bottomContent}
            <Image
              source={require('../../../assets/login_logo.png')}
              style={styles.logo}
              testID="auth-logo"
            />
          </View>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: spacing.lg,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    ...typography.h1,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.xxl,
  },
  bottomSection: {
    alignItems: 'center',
    paddingBottom: spacing.xxl,
    gap: spacing.xs,
  },
  logo: {
    height: Math.max(screenHeight * 0.12, 30),
    resizeMode: 'contain',
  },
});

export default AuthScreen;
