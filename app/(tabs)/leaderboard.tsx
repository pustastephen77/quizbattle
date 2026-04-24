import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Colors, Spacing, BorderRadius, FontSize } from '../src/constants/theme';
import { useGame } from '../src/context/GameContext';
import { LeaderboardEntry } from '../src/types';
import { getRankTitle, getRankColor } from '../src/utils/elo';

const mockLeaderboard: LeaderboardEntry[] = [
  { rank: 1, id: '1', name: 'QuizMaster', avatar: '🏆', elo: 1850, wins: 150 },
  { rank: 2, id: '2', name: 'Brainiac', avatar: '🧠', elo: 1720, wins: 120 },
  { rank: 3, id: '3', name: 'TriviaKing', avatar: '👑', elo: 1680, wins: 95 },
  { rank: 4, id: '4', name: 'WisdomSage', avatar: '🎓', elo: 1550, wins: 80 },
  { rank: 5, id: '5', name: 'MindChamp', avatar: '🏅', elo: 1480, wins: 70 },
  { rank: 6, id: '6', name: 'KnowledgeNinja', avatar: '🥷', elo: 1420, wins: 60 },
  { rank: 7, id: '7', name: 'SmartyPants', avatar: '🤓', elo: 1350, wins: 55 },
  { rank: 8, id: '8', name: 'QuizWhiz', avatar: '✨', elo: 1280, wins: 45 },
  { rank: 9, id: '9', name: 'FactHunter', avatar: '🎯', elo: 1200, wins: 40 },
  { rank: 10, id: '10', name: 'BrainStorm', avatar: '⚡', elo: 1150, wins: 35 },
];

export default function LeaderboardScreen() {
  const { state } = useGame();
  const { player } = state;
  
  const [filteredList, setFilteredList] = useState(mockLeaderboard);
  const [userRank, setUserRank] = useState(0);

  useEffect(() => {
    const allPlayers = [...mockLeaderboard, {
      rank: 0,
      id: player.id,
      name: player.name,
      avatar: player.avatar,
      elo: player.elo,
      wins: player.correctAnswers,
    }].sort((a, b) => b.elo - a.elo);

    const userIndex = allPlayers.findIndex(p => p.id === player.id);
    setUserRank(userIndex + 1);
  }, [player]);

  const getTopThreeColor = (rank: number) => {
    if (rank === 1) return Colors.gold;
    if (rank === 2) return '#C0C0C0';
    if (rank === 3) return '#CD7F32';
    return Colors.textSecondary;
  };

  const getTopThreeEmoji = (rank: number) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return '';
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Leaderboard</Text>
      
      <View style={styles.podium}>
        {[mockLeaderboard[1], mockLeaderboard[0], mockLeaderboard[2]].map((entry, index) => {
          const actualIndex = index;
          return (
            <View 
              key={entry.id} 
              style={[
                styles.podiumItem, 
                actualIndex === 1 && styles.podiumCenter,
                index === 0 && { height: 90 },
                index === 1 && { height: 120 },
                index === 2 && { height: 70 },
              ]}
            >
              <Text style={styles.podiumAvatar}>{entry.avatar}</Text>
              <Text style={styles.podiumName} numberOfLines={1}>{entry.name}</Text>
              <View style={[styles.podiumRank, { backgroundColor: getTopThreeColor(actualIndex + 1) }]}>
                <Text style={styles.podiumRankText}>{actualIndex + 1}</Text>
              </View>
              <Text style={styles.podiumElo}>{entry.elo}</Text>
            </View>
          );
        })}
      </View>

      <View style={styles.listContainer}>
        {filteredList.slice(0, 10).map((entry) => (
          <View key={entry.id} style={styles.listItem}>
            <View style={styles.rankContainer}>
              {getTopThreeEmoji(entry.rank) ? (
                <Text style={styles.topThreeEmoji}>{getTopThreeEmoji(entry.rank)}</Text>
              ) : (
                <Text style={styles.rankText}>{entry.rank}</Text>
              )}
            </View>
            <Text style={styles.listAvatar}>{entry.avatar}</Text>
            <View style={styles.listInfo}>
              <Text style={styles.listName} numberOfLines={1}>{entry.name}</Text>
              <Text style={styles.listElo}>{entry.elo} ELO</Text>
            </View>
            <Text style={styles.listWins}>W: {entry.wins}</Text>
          </View>
        ))}
      </View>

      {player.elo > 0 && userRank > 10 && (
        <View style={styles.userRankContainer}>
          <Text style={styles.userRankLabel}>Your Rank</Text>
          <View style={styles.listItem}>
            <View style={styles.rankContainer}>
              <Text style={styles.rankText}>{userRank}</Text>
            </View>
            <Text style={styles.listAvatar}>{player.avatar}</Text>
            <View style={styles.listInfo}>
              <Text style={styles.listName} numberOfLines={1}>{player.name}</Text>
              <Text style={styles.listElo}>{player.elo} ELO</Text>
            </View>
            <Text style={styles.listWins}>W: {player.correctAnswers}</Text>
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: Spacing.md,
  },
  title: {
    color: Colors.textPrimary,
    fontSize: FontSize.h1,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: Spacing.lg,
    marginTop: Spacing.lg,
  },
  podium: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end',
    marginBottom: Spacing.lg,
    gap: Spacing.sm,
  },
  podiumItem: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    alignItems: 'center',
    width: 80,
  },
  podiumCenter: {
    width: 100,
  },
  podiumAvatar: {
    fontSize: 32,
  },
  podiumName: {
    color: Colors.textPrimary,
    fontSize: FontSize.caption,
    fontWeight: '600',
    marginTop: Spacing.xs,
  },
  podiumRank: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Spacing.xs,
  },
  podiumRankText: {
    color: Colors.background,
    fontSize: FontSize.caption - 2,
    fontWeight: 'bold',
  },
  podiumElo: {
    color: Colors.gold,
    fontSize: FontSize.caption,
    fontWeight: 'bold',
  },
  listContainer: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.surfaceLight,
  },
  rankContainer: {
    width: 30,
    alignItems: 'center',
  },
  rankText: {
    color: Colors.textSecondary,
    fontSize: FontSize.body,
    fontWeight: 'bold',
  },
  topThreeEmoji: {
    fontSize: 20,
  },
  listAvatar: {
    fontSize: 28,
    marginRight: Spacing.sm,
  },
  listInfo: {
    flex: 1,
  },
  listName: {
    color: Colors.textPrimary,
    fontSize: FontSize.body,
    fontWeight: '600',
  },
  listElo: {
    color: Colors.gold,
    fontSize: FontSize.caption,
    fontWeight: 'bold',
  },
  listWins: {
    color: Colors.textSecondary,
    fontSize: FontSize.caption,
  },
  userRankContainer: {
    marginTop: Spacing.lg,
  },
  userRankLabel: {
    color: Colors.textPrimary,
    fontSize: FontSize.body,
    fontWeight: 'bold',
    marginBottom: Spacing.sm,
  },
});