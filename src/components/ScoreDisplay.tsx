import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Player } from '../types';
import { Colors, Spacing, BorderRadius, FontSize } from '../constants/theme';
import { getRankTitle, getRankColor } from '../utils/elo';

interface ScoreDisplayProps {
  player: Player;
  isPlayer: boolean;
}

export function ScoreDisplay({ player, isPlayer }: ScoreDisplayProps) {
  const rankTitle = getRankTitle(player.elo);
  const rankColor = getRankColor(player.elo);

  return (
    <View style={[styles.container, isPlayer && styles.playerContainer]}>
      <Text style={styles.avatar}>{player.avatar}</Text>
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{player.name}</Text>
        <View style={styles.eloContainer}>
          <Text style={[styles.elo, { color: rankColor }]}>{player.elo}</Text>
          <Text style={styles.rank}>{rankTitle}</Text>
        </View>
      </View>
      <View style={styles.scoreContainer}>
        <Text style={styles.score}>{player.score}</Text>
        {player.streak > 0 && (
          <View style={styles.streakBadge}>
            <Text style={styles.streakText}>🔥 {player.streak}</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
  },
  playerContainer: {
    backgroundColor: Colors.surfaceLight,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  avatar: {
    fontSize: 36,
    marginRight: Spacing.sm,
  },
  info: {
    flex: 1,
  },
  name: {
    color: Colors.textPrimary,
    fontSize: FontSize.body,
    fontWeight: '600',
    marginBottom: 2,
  },
  eloContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  elo: {
    fontSize: FontSize.caption,
    fontWeight: 'bold',
  },
  rank: {
    color: Colors.textSecondary,
    fontSize: FontSize.caption - 2,
    marginLeft: Spacing.xs,
  },
  scoreContainer: {
    alignItems: 'flex-end',
  },
  score: {
    color: Colors.textPrimary,
    fontSize: FontSize.h2,
    fontWeight: 'bold',
  },
  streakBadge: {
    backgroundColor: Colors.warning,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.sm,
    marginTop: 2,
  },
  streakText: {
    color: Colors.background,
    fontSize: FontSize.caption - 2,
    fontWeight: 'bold',
  },
});