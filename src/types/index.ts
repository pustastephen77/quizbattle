export type GameState =
  | 'LOBBY'
  | 'MATCH_START'
  | 'ROUND_QUESTION'
  | 'ROUND_ANSWER'
  | 'LIFELINE_USED'
  | 'ROUND_RESULT'
  | 'FINAL_RESULT'
  | 'GAME_OVER';

export type GameAction =
  | { type: 'START_MATCH' }
  | { type: 'NEXT_ROUND' }
  | { type: 'SUBMIT_ANSWER'; answer: number; timeRemaining: number }
  | { type: 'USE_LIFELINE' }
  | { type: 'TIMEOUT' }
  | { type: 'END_MATCH' }
  | { type: 'RETURN_HOME' };

export type Category = 'science' | 'math' | 'history' | 'geography' | 'literature';
export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Question {
  id: string;
  category: Category;
  difficulty: Difficulty;
  question: string;
  options: string[];
  correctIndex: number;
}

export interface Player {
  id: string;
  name: string;
  avatar: string;
  elo: number;
  score: number;
  streak: number;
  correctAnswers: number;
}

export interface MatchRecord {
  id: string;
  opponentName: string;
  opponentElo: number;
  playerScore: number;
  opponentScore: number;
  eloChange: number;
  timestamp: string;
  won: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  elo: number;
  gamesPlayed: number;
  wins: number;
  losses: number;
  currentStreak: number;
  bestStreak: number;
  createdAt: string;
}

export interface LeaderboardEntry {
  rank: number;
  id: string;
  name: string;
  avatar: string;
  elo: number;
  wins: number;
}

export interface GameContextType {
  state: GameState;
  currentRound: number;
  totalRounds: number;
  player: Player;
  opponent: Player;
  currentQuestion: Question | null;
  playerAnswer: number | null;
  opponentAnswer: number | null;
  roundPoints: number;
  liflineUsed: boolean;
  eliminatedOptions: number[];
}

export interface Settings {
  soundEnabled: boolean;
}