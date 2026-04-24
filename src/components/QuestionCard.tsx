import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Question } from '../types';
import { Colors, Spacing, BorderRadius, FontSize } from '../constants/theme';

interface QuestionCardProps {
  question: Question;
}

export function QuestionCard({ question }: QuestionCardProps) {
  const getDifficultyColor = () => {
    switch (question.difficulty) {
      case 'easy':
        return Colors.green;
      case 'medium':
        return Colors.warning;
      case 'hard':
        return Colors.error;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={[styles.categoryBadge, { backgroundColor: Colors.primary }]}>
          <Text style={styles.categoryText}>{question.category}</Text>
        </View>
        <View style={[styles.difficultyBadge, { backgroundColor: getDifficultyColor() }]}>
          <Text style={styles.difficultyText}>{question.difficulty}</Text>
        </View>
      </View>
      <Text style={styles.question}>{question.question}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  categoryBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
  },
  categoryText: {
    color: Colors.textPrimary,
    fontSize: FontSize.caption,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  difficultyBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
  },
  difficultyText: {
    color: Colors.textPrimary,
    fontSize: FontSize.caption,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  question: {
    color: Colors.textPrimary,
    fontSize: FontSize.h3,
    fontWeight: '600',
    lineHeight: 28,
  },
});