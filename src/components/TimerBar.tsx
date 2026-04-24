import React, { useState, useEffect, useCallback } from 'react';
import { View, StyleSheet, Animated, Easing } from 'react-native';
import { Colors, BorderRadius } from '../constants/theme';

interface TimerBarProps {
  duration: number;
  isActive: boolean;
  onTimeout: () => void;
}

export function TimerBar({ duration, isActive, onTimeout }: TimerBarProps) {
  const [timeLeft, setTimeLeft] = useState(duration);
  const animatedWidth = React.useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (!isActive) {
      setTimeLeft(duration);
      animatedWidth.setValue(1);
      return;
    }

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          onTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    Animated.timing(animatedWidth, {
      toValue: 0,
      duration: duration * 1000,
      easing: Easing.linear,
      useNativeDriver: false,
    }).start();

    return () => {
      clearInterval(interval);
      animatedWidth.setValue(1);
    };
  }, [isActive, duration, onTimeout]);

  const getColor = () => {
    if (timeLeft > 10) return Colors.green;
    if (timeLeft > 5) return Colors.warning;
    return Colors.error;
  };

  const progress = timeLeft / duration;

  return (
    <View style={styles.container}>
      <View style={styles.timerBackground}>
        <Animated.View
          style={[
            styles.timerProgress,
            {
              width: animatedWidth.interpolate({
                inputRange: [0, 1],
                outputRange: ['0%', '100%'],
              }),
              backgroundColor: getColor(),
            },
          ]}
        />
      </View>
      <View style={styles.timeContainer}>
        <Animated.Text style={[styles.timeText, { color: getColor() }]}>
          {Math.ceil(timeLeft)}
        </Animated.Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginVertical: 8,
  },
  timerBackground: {
    height: 8,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.sm,
    overflow: 'hidden',
  },
  timerProgress: {
    height: '100%',
    borderRadius: BorderRadius.sm,
  },
  timeContainer: {
    position: 'absolute',
    right: 0,
    top: -20,
  },
  timeText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
});