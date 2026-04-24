import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, Easing } from 'react-native';
import { useRouter } from 'expo-router';
import { useGame } from '../src/context/GameContext';
import { Colors, Spacing, BorderRadius, FontSize } from '../src/constants/theme';

export default function LobbyScreen() {
  const router = useRouter();
  const { state, dispatch } = useGame();
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );
    pulse.start();

    const timeout = setTimeout(() => {
      dispatch({ type: 'START_MATCH' });
      router.replace('/match');
    }, 2000);

    return () => {
      pulse.stop();
      clearTimeout(timeout);
    };
  }, []);

  const handleCancel = () => {
    router.replace('/');
  };

  return (
    <View style={styles.container}>
      <Animated.Text style={[styles.icon, { transform: [{ scale: pulseAnim }] }]}>
        🎯
      </Animated.Text>
      <Text style={styles.title}>Finding Opponent</Text>
      <Text style={styles.subtitle}>Searching for a worthy challenger...</Text>
      
      <View style={styles.dotsContainer}>
        <Animated.View style={[styles.dot, { opacity: pulseAnim }]} />
        <Animated.View style={[styles.dot, { opacity: pulseAnim }]} />
        <Animated.View style={[styles.dot, { opacity: pulseAnim }]} />
      </View>

      <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
        <Text style={styles.cancelText}>Cancel</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.lg,
  },
  icon: {
    fontSize: 80,
    marginBottom: Spacing.lg,
  },
  title: {
    color: Colors.textPrimary,
    fontSize: FontSize.h1,
    fontWeight: 'bold',
    marginBottom: Spacing.sm,
  },
  subtitle: {
    color: Colors.textSecondary,
    fontSize: FontSize.body,
    textAlign: 'center',
  },
  dotsContainer: {
    flexDirection: 'row',
    marginTop: Spacing.xl,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.primary,
    marginHorizontal: Spacing.xs,
  },
  cancelButton: {
    marginTop: Spacing.xl,
    padding: Spacing.md,
  },
  cancelText: {
    color: Colors.error,
    fontSize: FontSize.body,
  },
});