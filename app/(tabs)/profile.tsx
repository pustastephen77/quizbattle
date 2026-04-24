import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { Colors, Spacing, BorderRadius, FontSize, avatars } from '../src/constants/theme';
import { useGame } from '../src/context/GameContext';
import { getRankTitle, getRankColor } from '../src/utils/elo';
import { loadMatchHistory, saveUserProfile } from '../src/utils/storage';

export default function ProfileScreen() {
  const { state } = useGame();
  const { player } = state;
  
  const [editingName, setEditingName] = React.useState(false);
  const [newName, setNewName] = React.useState(player.name);

  const rankTitle = getRankTitle(player.elo);
  const rankColor = getRankColor(player.elo);

  const handleSaveName = async () => {
    if (newName.trim().length < 2) {
      Alert.alert('Error', 'Name must be at least 2 characters');
      return;
    }
    setEditingName(false);
  };

  const handleSelectAvatar = (avatar: string) => {
    // Avatar selection logic would go here
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Profile</Text>

      <View style={styles.avatarContainer}>
        <Text style={styles.bigAvatar}>{player.avatar}</Text>
        <View style={styles.avatarGrid}>
          {avatars.map((avatar, index) => (
            <TouchableOpacity 
              key={index} 
              style={[
                styles.avatarOption,
                player.avatar === avatar && styles.avatarSelected
              ]}
              onPress={() => handleSelectAvatar(avatar)}
            >
              <Text style={styles.avatarEmoji}>{avatar}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.nameContainer}>
        {editingName ? (
          <>
            <TextInput
              style={styles.nameInput}
              value={newName}
              onChangeText={setNewName}
              placeholder="Enter name"
              placeholderTextColor={Colors.textSecondary}
              maxLength={15}
            />
            <TouchableOpacity style={styles.saveButton} onPress={handleSaveName}>
              <Text style={styles.saveButtonText}>Save</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <Text style={styles.name}>{player.name}</Text>
            <TouchableOpacity onPress={() => setEditingName(true)}>
              <Text style={styles.editText}>Edit</Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      <View style={[styles.rankBadge, { backgroundColor: rankColor }]}>
        <Text style={styles.rankText}>{rankTitle}</Text>
      </View>

      <View style={styles.statsCard}>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>ELO Rating</Text>
          <Text style={styles.statValue}>{player.elo}</Text>
        </View>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Total Score</Text>
          <Text style={styles.statValue}>{player.score}</Text>
        </View>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Correct Answers</Text>
          <Text style={styles.statValue}>{player.correctAnswers}</Text>
        </View>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Best Streak</Text>
          <Text style={styles.statValue}>🔥 {player.streak}</Text>
        </View>
      </View>

      <View style={styles.settingsCard}>
        <Text style={styles.settingsTitle}>Settings</Text>
        <TouchableOpacity style={styles.settingItem}>
          <Text style={styles.settingText}>Sound Effects</Text>
          <View style={styles.toggle}>
            <Text style={styles.toggleText}>ON</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.settingItem}>
          <Text style={styles.settingText}>Vibration</Text>
          <View style={styles.toggle}>
            <Text style={styles.toggleText}>ON</Text>
          </View>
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
    marginTop: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  bigAvatar: {
    fontSize: 80,
    marginBottom: Spacing.md,
  },
  avatarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  avatarOption: {
    padding: Spacing.sm,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.surface,
  },
  avatarSelected: {
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  avatarEmoji: {
    fontSize: 28,
  },
  nameContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  name: {
    color: Colors.textPrimary,
    fontSize: FontSize.h2,
    fontWeight: 'bold',
    marginRight: Spacing.md,
  },
  nameInput: {
    color: Colors.textPrimary,
    fontSize: FontSize.h2,
    fontWeight: 'bold',
    backgroundColor: Colors.surface,
    padding: Spacing.sm,
    borderRadius: BorderRadius.md,
    marginRight: Spacing.md,
    minWidth: 150,
  },
  saveButton: {
    backgroundColor: Colors.primary,
    padding: Spacing.sm,
    borderRadius: BorderRadius.md,
  },
  saveButtonText: {
    color: Colors.textPrimary,
    fontSize: FontSize.body,
    fontWeight: 'bold',
  },
  editText: {
    color: Colors.primary,
    fontSize: FontSize.body,
  },
  rankBadge: {
    alignSelf: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.lg,
  },
  rankText: {
    color: Colors.background,
    fontSize: FontSize.body,
    fontWeight: 'bold',
  },
  statsCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  statLabel: {
    color: Colors.textSecondary,
    fontSize: FontSize.body,
  },
  statValue: {
    color: Colors.textPrimary,
    fontSize: FontSize.body,
    fontWeight: 'bold',
  },
  settingsCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
  },
  settingsTitle: {
    color: Colors.textPrimary,
    fontSize: FontSize.body,
    fontWeight: 'bold',
    marginBottom: Spacing.md,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.surfaceLight,
  },
  settingText: {
    color: Colors.textPrimary,
    fontSize: FontSize.body,
  },
  toggle: {
    backgroundColor: Colors.accent,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
  },
  toggleText: {
    color: Colors.background,
    fontSize: FontSize.caption,
    fontWeight: 'bold',
  },
});