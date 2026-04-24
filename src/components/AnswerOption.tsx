import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors, Spacing, BorderRadius, FontSize } from '../constants/theme';

interface AnswerOptionProps {
  label: string;
  text: string;
  index: number;
  isSelected: boolean;
  isCorrect?: boolean;
  isRevealed?: boolean;
  isDisabled: boolean;
  isEliminated?: boolean;
  onPress: (index: number) => void;
}

const optionLabels = ['A', 'B', 'C', 'D'];

export function AnswerOption({
  label,
  text,
  index,
  isSelected,
  isCorrect,
  isRevealed,
  isDisabled,
  isEliminated,
  onPress,
}: AnswerOptionProps) {
  const getBackgroundColor = () => {
    if (isEliminated) return Colors.surface;
    if (isRevealed) {
      if (isCorrect) return Colors.accent;
      if (isSelected && !isCorrect) return Colors.error;
    }
    if (isSelected && !isRevealed) return Colors.primary;
    return Colors.surfaceLight;
  };

  const getBorderColor = () => {
    if (isEliminated) return Colors.textSecondary;
    if (isRevealed) {
      if (isCorrect) return Colors.accent;
      if (isSelected && !isCorrect) return Colors.error;
    }
    if (isSelected && !isRevealed) return Colors.primary;
    return 'transparent';
  };

  return (
    <TouchableOpacity
      style={[
        styles.container,
        {
          backgroundColor: getBackgroundColor(),
          borderColor: getBorderColor(),
          opacity: isEliminated ? 0.3 : 1,
        },
      ]}
      onPress={() => !isDisabled && !isEliminated && onPress(index)}
      disabled={isDisabled || isEliminated}
      activeOpacity={0.7}
    >
      <View style={[styles.labelContainer, { backgroundColor: isEliminated ? Colors.textSecondary : Colors.primary }]}>
        <Text style={styles.label}>{isEliminated ? '✕' : optionLabels[index]}</Text>
      </View>
      <Text style={[styles.text, isEliminated && styles.eliminatedText]} numberOfLines={2}>
        {text}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 2,
    marginVertical: Spacing.xs,
  },
  labelContainer: {
    width: 32,
    height: 32,
    borderRadius: BorderRadius.sm,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.sm,
  },
  label: {
    color: Colors.textPrimary,
    fontSize: FontSize.body,
    fontWeight: 'bold',
  },
  text: {
    flex: 1,
    color: Colors.textPrimary,
    fontSize: FontSize.body,
  },
  eliminatedText: {
    textDecorationLine: 'line-through',
    color: Colors.textSecondary,
  },
});