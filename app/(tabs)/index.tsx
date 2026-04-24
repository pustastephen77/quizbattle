import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useGame } from '../src/context/GameContext';
import { Colors, Spacing, BorderRadius, FontSize } from '../src/constants/theme';
import { getRankTitle, getRankColor } from '../src/utils/elo';

export default function HomeScreen() {
  const router = useRouter();
  const { state } = useGame();
  const { player } = state;

  const rankTitle = getRankTitle(player.elo);
  const rankColor = getRankColor(player.elo);

  const handleFindMatch = () => {
    router.push('/lobby');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.avatar}>{player.avatar || '👤'}</Text>
        <Text style={styles.name}>{player.name || 'Player'}</Text>
        <View style={[styles.rankBadge, { backgroundColor: rankColor }]}>
          <Text style={styles.rankText}>{rankTitle}</Text>
        </View>
      </View>

      <View style={styles.eloCard}>
        <Text style={styles.eloLabel}>ELO Rating</Text>
        <Text style={styles.eloValue}>{player.elo}</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{player.score || 0}</Text>
          <Text style={styles.statLabel}>Score</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>🔥 {player.streak || 0}</Text>
          <Text style={styles.statLabel}>Streak</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{player.correctAnswers}</Text>
          <Text style={styles.statLabel}>Correct</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.playButton} onPress={handleFindMatch}>
        <Text style={styles.playButtonText}>Find Match</Text>
      </TouchableOpacity>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>How to Play</Text>
        <Text style={styles.infoText}>• Answer questions within 15 seconds</Text>
        <Text style={styles.infoText}>• Build streaks for bonus points</Text>
        <Text style={styles.infoText}>• Use lifeline to eliminate 2 wrong answers</Text>
        <Text style={styles.infoText}>• Win ELO points to climb the ranks!</Text>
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
  header: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
    marginTop: Spacing.lg,
  },
  avatar: {
    fontSize: 72,
    marginBottom: Spacing.sm,
  },
  name: {
    color: Colors.textPrimary,
    fontSize: FontSize.h1,
    fontWeight: 'bold',
    marginBottom: Spacing.sm,
  },
  rankBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.lg,
  },
  rankText: {
    color: Colors.background,
    fontSize: FontSize.caption,
    fontWeight: 'bold',
  },
  eloCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  eloLabel: {
    color: Colors.textSecondary,
    fontSize: FontSize.body,
    marginBottom: Spacing.xs,
  },
  eloValue: {
    color: Colors.gold,
    fontSize: 48,
    fontWeight: 'bold',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: Spacing.lg,
  },
  statCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    alignItems: 'center',
    minWidth: 90,
  },
  statValue: {
    color: Colors.textPrimary,
    fontSize: FontSize.h2,
    fontWeight: 'bold',
  },
  statLabel: {
    color: Colors.textSecondary,
    fontSize: FontSize.caption,
  },
  playButton: {
    backgroundColor: Colors.primary,
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  playButtonText: {
    color: Colors.textPrimary,
    fontSize: FontSize.h3,
    fontWeight: 'bold',
  },
  infoCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
  },
  infoTitle: {
    color: Colors.textPrimary,
    fontSize: FontSize.body,
    fontWeight: 'bold',
    marginBottom: Spacing.md,
  },
  infoText: {
    color: Colors.textSecondary,
    fontSize: FontSize.body,
    marginBottom: Spacing.xs,
  },
});