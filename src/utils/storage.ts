import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserProfile, MatchRecord, Settings } from '../types';

const KEYS = {
  USER_PROFILE: '@user/profile',
  MATCH_HISTORY: '@game/matchHistory',
  SETTINGS: '@settings/sound',
};

export async function saveUserProfile(profile: UserProfile): Promise<void> {
  await AsyncStorage.setItem(KEYS.USER_PROFILE, JSON.stringify(profile));
}

export async function loadUserProfile(): Promise<UserProfile | null> {
  const data = await AsyncStorage.getItem(KEYS.USER_PROFILE);
  if (!data) return null;
  return JSON.parse(data);
}

export async function saveMatchHistory(matches: MatchRecord[]): Promise<void> {
  await AsyncStorage.setItem(KEYS.MATCH_HISTORY, JSON.stringify(matches));
}

export async function loadMatchHistory(): Promise<MatchRecord[]> {
  const data = await AsyncStorage.getItem(KEYS.MATCH_HISTORY);
  if (!data) return [];
  return JSON.parse(data);
}

export async function addMatchToHistory(match: MatchRecord): Promise<void> {
  const history = await loadMatchHistory();
  history.unshift(match);
  await saveMatchHistory(history);
}

export async function saveSettings(settings: Settings): Promise<void> {
  const current = await loadSettings();
  await AsyncStorage.setItem(KEYS.SETTINGS, JSON.stringify({ ...current, ...settings }));
}

export async function loadSettings(): Promise<Settings> {
  const data = await AsyncStorage.getItem(KEYS.SETTINGS);
  if (!data) return { soundEnabled: true };
  return JSON.parse(data);
}

export async function createDefaultProfile(name: string): Promise<UserProfile> {
  const profile: UserProfile = {
    id: Date.now().toString(),
    name,
    avatar: '👤',
    elo: 1000,
    gamesPlayed: 0,
    wins: 0,
    losses: 0,
    currentStreak: 0,
    bestStreak: 0,
    createdAt: new Date().toISOString(),
  };
  await saveUserProfile(profile);
  return profile;
}

export async function clearAllData(): Promise<void> {
  await AsyncStorage.multiRemove(Object.values(KEYS));
}