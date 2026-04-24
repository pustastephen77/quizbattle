import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { GameState, GameAction, Question, Player, MatchRecord } from '../types';
import { getRandomQuestions } from '../data/questions';
import { calculatePoints, getNextStreak } from '../utils/scoring';
import { calculateEloChange } from '../utils/elo';
import { saveUserProfile, loadUserProfile, addMatchToHistory, createDefaultProfile } from '../utils/storage';

interface GameContextState {
  isLoading: boolean;
  profile: Player | null;
  gameState: GameState;
  currentRound: number;
  totalRounds: number;
  questions: Question[];
  player: Player;
  opponent: Player;
  currentQuestion: Question | null;
  playerAnswer: number | null;
  opponentAnswer: number | null;
  roundPoints: number;
  lifelineUsed: boolean;
  eliminatedOptions: number[];
  matchResult: MatchRecord | null;
  error: string | null;
}

type GameContextAction =
  | { type: 'INIT_USER'; profile: Player }
  | { type: 'START_MATCH' }
  | { type: 'NEXT_ROUND' }
  | { type: 'SUBMIT_ANSWER'; answer: number; timeRemaining: number }
  | { type: 'USE_LIFELINE' }
  | { type: 'TIMEOUT' }
  | { type: 'END_MATCH' }
  | { type: 'RETURN_HOME' }
  | { type: 'SET_ERROR'; error: string };

const TOTAL_ROUNDS = 10;
const TIME_LIMIT = 15;

const opponentNames = ['QuizMaster', 'Brainiac', 'TriviaKing', 'QuizWhiz', 'KnowledgeNinja', 'WisdomSeeker', 'MindChamp', 'SmartyPants'];

function generateOpponent(): Player {
  const name = opponentNames[Math.floor(Math.random() * opponentNames.length)];
  return {
    id: 'opponent-' + Date.now(),
    name,
    avatar: '🤖',
    elo: 900 + Math.floor(Math.random() * 300),
    score: 0,
    streak: 0,
    correctAnswers: 0,
  };
}

function generatePlayerFromProfile(profile: any): Player {
  return {
    id: profile.id,
    name: profile.name,
    avatar: profile.avatar,
    elo: profile.elo,
    score: 0,
    streak: profile.currentStreak || 0,
    correctAnswers: 0,
  };
}

const initialState: GameContextState = {
  isLoading: true,
  profile: null,
  gameState: 'LOBBY',
  currentRound: 0,
  totalRounds: TOTAL_ROUNDS,
  questions: [],
  player: { id: '', name: '', avatar: '', elo: 1000, score: 0, streak: 0, correctAnswers: 0 },
  opponent: { id: '', name: '', avatar: '', elo: 1000, score: 0, streak: 0, correctAnswers: 0 },
  currentQuestion: null,
  playerAnswer: null,
  opponentAnswer: null,
  roundPoints: 0,
  lifelineUsed: false,
  eliminatedOptions: [],
  matchResult: null,
  error: null,
};

function gameReducer(state: GameContextState, action: GameContextAction): GameContextState {
  switch (action.type) {
    case 'INIT_USER': {
      return {
        ...state,
        isLoading: false,
        profile: action.profile,
        player: action.profile,
      };
    }

    case 'START_MATCH': {
      const opponent = generateOpponent();
      const questions = getRandomQuestions(TOTAL_ROUNDS);
      return {
        ...state,
        gameState: 'MATCH_START',
        currentRound: 0,
        questions,
        player: { ...state.player, score: 0, streak: 0, correctAnswers: 0 },
        opponent: { ...opponent, score: 0, streak: 0, correctAnswers: 0 },
        currentQuestion: questions[0] || null,
        playerAnswer: null,
        opponentAnswer: null,
        roundPoints: 0,
        lifelineUsed: false,
        eliminatedOptions: [],
      };
    }

    case 'NEXT_ROUND': {
      const nextRound = state.currentRound + 1;
      if (nextRound >= state.totalRounds) {
        const playerWon = state.player.score > state.opponent.score;
        const won = state.player.score === state.opponent.score ? false : playerWon;
        const actualScore = won ? 1 : 0;
        const eloDelta = calculateEloChange(state.player.elo, state.opponent.elo, actualScore);
        const newPlayerElo = state.player.elo + eloDelta;
        
        const matchResult: MatchRecord = {
          id: Date.now().toString(),
          opponentName: state.opponent.name,
          opponentElo: state.opponent.elo,
          playerScore: state.player.score,
          opponentScore: state.opponent.score,
          eloChange: eloDelta,
          timestamp: new Date().toISOString(),
          won,
        };

        return {
          ...state,
          gameState: 'FINAL_RESULT',
          matchResult,
          player: { ...state.player, elo: newPlayerElo },
        };
      }

      return {
        ...state,
        gameState: 'ROUND_QUESTION',
        currentRound: nextRound,
        currentQuestion: state.questions[nextRound] || null,
        playerAnswer: null,
        opponentAnswer: null,
        roundPoints: 0,
        eliminatedOptions: [],
      };
    }

    case 'SUBMIT_ANSWER': {
      if (!state.currentQuestion || state.gameState !== 'ROUND_QUESTION') {
        return state;
      }

      const isCorrect = action.answer === state.currentQuestion.correctIndex;
      const newStreak = getNextStreak(isCorrect, state.player.streak);
      const points = calculatePoints(isCorrect, action.timeRemaining, state.player.streak, state.lifelineUsed);
      
      const correctIfEliminated = state.eliminatedOptions.includes(state.currentQuestion.correctIndex);
      const finalIsCorrect = state.lifelineUsed && correctIfEliminated ? true : isCorrect;
      const finalPoints = calculatePoints(finalIsCorrect, action.timeRemaining, state.player.streak, state.lifelineUsed);

      const opponentCorrect = Math.random() > 0.5;
      const opponentTime = Math.floor(Math.random() * TIME_LIMIT);
      let oppStreak = getNextStreak(opponentCorrect, state.opponent.streak);
      let oppPoints = calculatePoints(opponentCorrect, opponentTime, state.opponent.streak, false);

      return {
        ...state,
        gameState: 'ROUND_ANSWER',
        playerAnswer: action.answer,
        opponentAnswer: opponentCorrect ? state.currentQuestion.correctIndex : (opponentCorrect ? 0 : 1),
        roundPoints: finalPoints,
        player: {
          ...state.player,
          score: state.player.score + finalPoints,
          streak: finalIsCorrect ? newStreak : 0,
          correctAnswers: state.player.correctAnswers + (finalIsCorrect ? 1 : 0),
        },
        opponent: {
          ...state.opponent,
          score: state.opponent.score + oppPoints,
          streak: oppStreak,
          correctAnswers: state.opponent.correctAnswers + (opponentCorrect ? 1 : 0),
        },
      };
    }

    case 'USE_LIFELINE': {
      if (state.lifelineUsed || !state.currentQuestion) {
        return state;
      }

      const correctIndex = state.currentQuestion.correctIndex;
      const wrongIndices = [0, 1, 2, 3].filter(i => i !== correctIndex);
      const shuffledWrong = wrongIndices.sort(() => Math.random() - 0.5);
      const eliminated = shuffledWrong.slice(0, 2);

      return {
        ...state,
        gameState: 'LIFELINE_USED',
        lifelineUsed: true,
        eliminatedOptions: eliminated,
      };
    }

    case 'TIMEOUT': {
      if (state.gameState !== 'ROUND_QUESTION') {
        return state;
      }

      const opponentCorrect = Math.random() > 0.5;
      const oppPoints = opponentCorrect ? 50 : 0;
      const oppStreak = opponentCorrect ? state.opponent.streak + 1 : 0;

      return {
        ...state,
        gameState: 'ROUND_ANSWER',
        playerAnswer: -1,
        opponentAnswer: opponentCorrect ? state.currentQuestion?.correctIndex || 0 : 0,
        roundPoints: 0,
        player: {
          ...state.player,
          score: state.player.score,
          streak: 0,
        },
        opponent: {
          ...state.opponent,
          score: state.opponent.score + oppPoints,
          streak: oppStreak,
          correctAnswers: state.opponent.correctAnswers + (opponentCorrect ? 1 : 0),
        },
      };
    }

    case 'END_MATCH': {
      return {
        ...state,
        gameState: 'GAME_OVER',
      };
    }

    case 'RETURN_HOME': {
      return {
        ...initialState,
        isLoading: false,
        profile: state.profile,
        player: state.player,
      };
    }

    case 'SET_ERROR': {
      return {
        ...state,
        error: action.error,
      };
    }

    default:
      return state;
  }
}

interface GameContextValue {
  state: GameContextState;
  dispatch: React.Dispatch<GameContextAction>;
}

const GameContext = createContext<GameContextValue | undefined>(undefined);

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  useEffect(() => {
    const initProfile = async () => {
      try {
        let profile = await loadUserProfile();
        if (!profile) {
          profile = await createDefaultProfile('Player');
        }
        dispatch({ type: 'INIT_USER', profile: generatePlayerFromProfile(profile) });
      } catch (error) {
        dispatch({ type: 'INIT_USER', profile: generatePlayerFromProfile({ id: '1', name: 'Player', avatar: '👤', elo: 1000, currentStreak: 0, createdAt: '' }) });
      }
    };
    initProfile();
  }, []);

  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}

export { TOTAL_ROUNDS, TIME_LIMIT };