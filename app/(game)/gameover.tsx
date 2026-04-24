import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useGame } from '../src/context/GameContext';
import { Colors, Spacing, BorderRadius, FontSize } from '../src/constants/theme';
import { getRankTitle, getRankColor } from '../src/utils/elo';

export default function GameOverScreen() {
  const router = useRouter();
  const { state, dispatch } = useGame();
  const { player, opponent, matchResult } = state;

  const won = player.score > opponent.score;
  const isDraw = player.score === opponent.score;
  const eloChange = matchResult?.eloChange || 0;
  const rankTitle = getRankTitle(player.elo);
  const rankColor = getRankColor(player.elo);

  const handlePlayAgain = () => {
    dispatch({ type: 'START_MATCH' });
    router.replace('/match');
  };

  const handleGoHome = () => {
    dispatch({ type: 'RETURN_HOME' });
    router.replace('/');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>
        {isDraw ? 'Draw!' : (won ? 'Victory!' : 'Defeat')}
      </Text>

      <View style={styles.resultCard}>
        <View style={styles.scoreRow}>
          <View style={styles.playerSection}>
            <Text style={styles.avatar}>{player.avatar}</Text>
            <Text style={styles.playerName} numberOfLines={1}>{player.name}</Text>
            <Text style={styles.playerScore}>{player.score}</Text>
          </View>

          <View style={styles.divider}>
            <Text style={styles.vsText}>-</Text>
          </View>

          <View style={styles.playerSection}>
            <Text style={styles.avatar}>{opponent.avatar}</Text>
            <Text style={styles.playerName} numberOfLines={1}>{opponent.name}</Text>
            <Text style={styles.playerScore}>{opponent.score}</Text>
          </View>
        </View>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statLabel}>Correct Answers</Text>
          <Text style={styles.statValue}>{player.correctAnswers}/{state.totalRounds}</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statLabel}>Best Streak</Text>
          <Text style={styles.statValue}>🔥 {player.streak}</Text>
        </View>
      </View>

      <View style={[styles.eloContainer, { backgroundColor: eloChange > 0 ? Colors.accent : Colors.error }]}>
        <Text style={styles.eloTitle}>ELO Rating</Text>
        <Text style={styles.eloChange}>
          {eloChange > 0 ? '+' : ''}{eloChange}
        </Text>
        <Text style={styles.newElo}>{player.elo} ({rankTitle})</Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.playAgainButton} onPress={handlePlayAgain}>
          <Text style={styles.playAgainText}>Play Again</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.homeButton} onPress={handleGoHome}>
          <Text style={styles.homeText}>Go Home</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: Spacing.lg,
  },
  title: {
    color: Colors.textPrimary,
    fontSize: FontSize.h1,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  resultCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  scoreRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  playerSection: {
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    fontSize: 48,
    marginBottom: Spacing.sm,
  },
  playerName: {
    color: Colors.textPrimary,
    fontSize: FontSize.body,
    fontWeight: '600',
    marginBottom: Spacing.xs,
    textAlign: 'center',
  },
  playerScore: {
    color: Colors.textPrimary,
    fontSize: FontSize.h1,
    fontWeight: 'bold',
  },
  divider: {
    paddingHorizontal: Spacing.md,
  },
  vsText: {
    color: Colors.textSecondary,
    fontSize: FontSize.h1,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: Spacing.lg,
  },
  statItem: {
    alignItems: 'center',
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    minWidth: 100,
  },
  statLabel: {
    color: Colors.textSecondary,
    fontSize: FontSize.caption,
    marginBottom: Spacing.xs,
  },
  statValue: {
    color: Colors.textPrimary,
    fontSize: FontSize.h2,
    fontWeight: 'bold',
  },
  eloContainer: {
    alignItems: 'center',
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.lg,
  },
  eloTitle: {
    color: Colors.background,
    fontSize: FontSize.body,
    fontWeight: '600',
    marginBottom: Spacing.xs,
  },
  eloChange: {
    color: Colors.background,
    fontSize: FontSize.h1,
    fontWeight: 'bold',
  },
  newElo: {
    color: Colors.background,
    fontSize: FontSize.body,
    opacity: 0.9,
  },
  buttonContainer: {
    gap: Spacing.md,
  },
  playAgainButton: {
    backgroundColor: Colors.primary,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
  },
  playAgainText: {
    color: Colors.textPrimary,
    fontSize: FontSize.body,
    fontWeight: 'bold',
  },
  homeButton: {
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
  },
  homeText: {
    color: Colors.textPrimary,
    fontSize: FontSize.body,
  },
});