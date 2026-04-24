import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Colors, Spacing, FontSize } from '../../src/constants/theme';

export default function ResultScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const { playerScore, opponentScore, pointsEarned, isCorrect } = params;
  const won = Number(playerScore) > Number(opponentScore);

  useEffect(() => {
    const timeout = setTimeout(() => {
      router.replace('/match');
    }, 2000);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={[styles.result, { color: isCorrect === 'true' ? Colors.accent : Colors.error }]}>
        {isCorrect === 'true' ? 'Correct!' : 'Wrong!'}
      </Text>
      {pointsEarned !== '0' && (
        <Text style={styles.points}>+{pointsEarned} points</Text>
      )}
      <Text style={styles.scores}>
        {playerScore} - {opponentScore}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  result: {
    fontSize: FontSize.h1,
    fontWeight: 'bold',
  },
  points: {
    fontSize: FontSize.h2,
    color: Colors.gold,
    marginTop: Spacing.md,
  },
  scores: {
    fontSize: FontSize.h3,
    color: Colors.textSecondary,
    marginTop: Spacing.lg,
  },
});