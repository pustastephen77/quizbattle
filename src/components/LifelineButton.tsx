import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Colors, Spacing, BorderRadius, FontSize } from '../constants/theme';

interface LifelineButtonProps {
  isUsed: boolean;
  onUse: () => void;
  disabled?: boolean;
}

export function LifelineButton({ isUsed, onUse, disabled }: LifelineButtonProps) {
  const handlePress = () => {
    if (isUsed || disabled) return;
    
    Alert.alert(
      'Use Lifeline',
      'This will eliminate 2 wrong answers but you will only earn 50% of the points. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Use', onPress: onUse },
      ]
    );
  };

  return (
    <TouchableOpacity
      style={[
        styles.container,
        isUsed && styles.used,
        disabled && styles.disabled,
      ]}
      onPress={handlePress}
      disabled={isUsed || disabled}
      activeOpacity={0.7}
    >
      <Text style={styles.icon}>{isUsed ? '✓' : '💡'}</Text>
      <Text style={styles.text}>{isUsed ? 'Used' : 'Lifeline'}</Text>
      {!isUsed && !disabled && (
        <Text style={styles.hint}>-2 wrong, 50% pts</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.warning,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
  },
  used: {
    backgroundColor: Colors.textSecondary,
  },
  disabled: {
    backgroundColor: Colors.surface,
    opacity: 0.5,
  },
  icon: {
    fontSize: 18,
    marginRight: Spacing.xs,
  },
  text: {
    color: Colors.background,
    fontSize: FontSize.body,
    fontWeight: '600',
  },
  hint: {
    color: Colors.background,
    fontSize: FontSize.caption,
    marginLeft: Spacing.xs,
    opacity: 0.8,
  },
});