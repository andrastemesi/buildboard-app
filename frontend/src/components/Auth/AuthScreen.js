import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, Image, Dimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, typography, spacing } from '../../constants/theme';

const { height: screenHeight } = Dimensions.get('window');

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
    paddingBottom: screenHeight * 0.28,
  },
  title: {
    ...typography.h1,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.xxl,
  },
  logo: {
    position: 'absolute',
    bottom: screenHeight * 0.09,
    alignSelf: 'center',
    width: screenHeight * 0.24,
    height: screenHeight * 0.24,
    resizeMode: 'contain',
  },
});

export default AuthScreen;
