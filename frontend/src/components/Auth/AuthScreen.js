import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, Image } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, typography, spacing } from '../../constants/theme';

const AuthScreen = ({ title, children }) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <LinearGradient
        colors={colors.gradientBackground}
        style={styles.gradient}
      >
        <View style={styles.container}>
          <Text style={styles.title}>{title}</Text>
          {children}
        </View>
        <Image
          source={require('../../../assets/login_logo.png')}
          style={styles.logo}
        />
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
    justifyContent: 'center',
    padding: spacing.lg,
    paddingBottom: 160,
  },
  title: {
    ...typography.h1,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.xxl,
  },
  logo: {
    position: 'absolute',
    bottom: spacing.md,
    alignSelf: 'center',
    width: 180,
    height: 180,
    resizeMode: 'contain',
  },
});

export default AuthScreen;
