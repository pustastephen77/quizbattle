# Quiz Battle - Peer-to-Peer Quiz Battle App Specification

## 1. Project Overview

- **Project Name**: QuizBattle
- **Project Type**: Cross-platform Mobile Application (React Native + Expo)
- **Core Functionality**: Real-time head-to-head quiz battle app where two students compete with time pressure, streak bonuses, ELO rating system, and a lifeline feature
- **Target Users**: Students (ages 12-25) who want competitive quiz gaming experience

---

## 2. Technical Architecture

### Navigation (Expo Router)
- **Tab Navigation**: Main bottom tabs (Play, Leaderboard, Profile)
- **Stack Navigation**: Game flow (Lobby → Match → Round → Result → Game Over)
- **Modal Navigation**: Settings, lifeline usage confirmation

### State Management
- **Choice**: Context + useReducer
- **Rationale**: Complex game state with finite state machine (FSM) requires explicit state transitions, predictable state updates, and easier debugging

### Local Persistence
- **Choice**: AsyncStorage
- **Schema**:
  - `@user/profile`: { name, avatar, elo, gamesPlayed, wins, losses, streak }
  - `@game/matchHistory`: [{ opponentId, opponentName, result, eloChange, timestamp }]
  - `@settings/sound`: boolean

### Core FSM States
```
LOBBY → MATCH_START → ROUND_QUESTION → ROUND_ANSWER → ROUND_RESULT → FINAL_RESULT → GAME_OVER
```

---

## 3. UI/UX Specification

### Color Palette
| Name | Hex Code | Usage |
|------|---------|-------|
| Primary | #6C5CE7 | Buttons, highlights |
| Secondary | #A29BFE | Secondary buttons |
| Accent | #00CEC9 | Correct answers, streaks |
| Error | #FF6B6B | Wrong answers |
| Warning | #FDCB6E | Timer warning |
| Background | #1A1A2E | Main background |
| Surface | #16213E | Cards, modals |
| TextPrimary | #FFFFFF | Primary text |
| TextSecondary | #A0A0B0 | Secondary text |
| Gold | #FFD700 | ELO/rank highlights |

### Typography
- **Font Family**: System default (San Francisco on iOS, Roboto on Android)
- **Headings**: 32px (H1), 24px (H2), 20px (H3)
- **Body**: 16px
- **Caption**: 14px

### Spacing System (8pt grid)
- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px

### Screen Breakdown

#### Screen 1: Home/Tab Screen
- Header with user info (avatar, name, ELO)
- "Find Match" prominent button
- Quick stats (games played, win rate)

#### Screen 2: Lobby Screen
- Waiting animation with "Searching for opponent..."
- Cancel button
- Estimated wait time

#### Screen 3: Match Screen (Main Game)
- Header: Both players' avatars, names, scores, ELO
- Question display area
- 4 answer options (A, B, C, D)
- Timer bar (countdown from 15 seconds)
- Lifeline button (icon)
- Current round number (e.g., "Round 3/10")

#### Screen 4: Round Result Screen
- Highlight winner of round
- Points earned/lost
- Streak indicator
- "Next Question" button

#### Screen 5: Game Over Screen
- Final results
- ELO change (gain/loss)
- New rank display
- Play again / Home buttons
- Share result option

#### Screen 6: Leaderboard Screen
- Top 10 players
- Current user rank highlighted
- Filtering options (global, friends)

#### Screen 7: Profile Screen
- User avatar selection
- Username
- Stats (ELO, games, win rate, best streak)
- Match history list
- Settings (sound toggle)

---

## 4. Functionality Specification

### Core Features

#### 4.1 Matchmaking
- Single player vs AI opponent (simplified for MVP)
- Random opponent selection from pool
- Match consists of 10 rounds

#### 4.2 Quiz Questions
- Categories: Science, Math, History, Geography, Literature
- Difficulty: Easy, Medium, Hard (rotates)
- 4 answer options per question
- Question pool stored locally (50+ questions)

#### 4.3 Timer System
- 15 seconds per question
- Visual countdown bar (color changes at 5s: green → yellow → red)
- Time bonus: Faster answer = more points

#### 4.4 Scoring System
- Base points: 100 per correct answer
- Time bonus: Up to +50 based on remaining time
- Streak bonus: 1.5x at 3 streaks, 2x at 5 streaks
- Wrong answer: 0 points

#### 4.5 Lifeline Feature
- Eliminates 2 wrong answers
- Halves the points (50% of calculated points)
- One use per match
- FSM integration: During ROUND_QUESTION state, can trigger LIFELINE_USED state

#### 4.6 ELO Rating System
```
New ELO = Old ELO + K * (Actual Score - Expected Score)
Expected Score = 1 / (1 + 10^((Opponent ELO - Player ELO) / 400))
K Factor = 32 (for new players), 16 (for established players)
```
- Win: Gain ELO based on opponent's rating
- Loss: Lose ELO based on opponent's rating
- Draw: No change

#### 4.7 Streak System
- Consecutive correct answers
- 3 streak: 1.5x multiplier
- 5+ streak: 2x multiplier
- Wrong answer resets streak

### Finite State Machine Implementation

```typescript
type GameState = 
  | 'LOBBY'
  | 'MATCH_START'
  | 'ROUND_QUESTION'
  | 'ROUND_ANSWER'
  | 'LIFELINEUSED'  // NEW STATE
  | 'ROUND_RESULT'
  | 'FINAL_RESULT'
  | 'GAME_OVER';

type GameAction =
  | { type: 'START_MATCH' }
  | { type: 'NEXT_ROUND' }
  | { type: 'SUBMIT_ANSWER'; answer: string; timeRemaining: number }
  | { type: 'USE_LIFELINE' }
  | { type: 'TIMEOUT' }
  | { type: 'END_MATCH' }
  | { type: 'RETURN_HOME' };
```

### ELO Calculation Function
```typescript
function calculateEloChange(
  playerElo: number,
  opponentElo: number,
  actualScore: number // 1 = win, 0.5 = draw, 0 = loss
): number {
  const expectedScore = 1 / (1 + Math.pow(10, (opponentElo - playerElo) / 400));
  const kFactor = playerElo < 1200 ? 32 : 16;
  return Math.round(kFactor * (actualScore - expectedScore));
}
```

---

## 5. Data Models

### User Profile
```typescript
interface UserProfile {
  id: string;
  name: string;
  avatar: string; // emoji or URI
  elo: number;
  gamesPlayed: number;
  wins: number;
  losses: number;
  currentStreak: number;
  bestStreak: number;
  createdAt: string;
}
```

### Question
```typescript
interface Question {
  id: string;
  category: 'science' | 'math' | 'history' | 'geography' | 'literature';
  difficulty: 'easy' | 'medium' | 'hard';
  question: string;
  options: string[4];
  correctIndex: number; // 0-3
}
```

### Match History
```typescript
interface MatchRecord {
  id: string;
  opponentName: string;
  playerScore: number;
  opponentScore: number;
  eloChange: number;
  timestamp: string;
}
```

---

## 6. Component List

### Core Components
1. **QuestionCard**: Displays question and answer options
2. **TimerBar**: Countdown timer with color transitions
3. **ScoreDisplay**: Player scores with animations
4. **AnswerOption**: Individual answer button with states
5. **LifelineButton**: Lifeline trigger with confirmation
6. **StreakBadge**: Visual streak indicator
7. **EloChangeIndicator**: Shows ELO gain/loss
8. **OpponentCard**: Shows opponent info
9. **LeaderboardItem**: Individual leaderboard entry
10. **ProfileStats**: User statistics display

### Navigation Components
1. **TabNavigator**: Bottom tab bar
2. **StackNavigator**: Game flow screens
3. **ModalWrapper**: Settings modal

---

## 7. Testing Requirements

### Unit Tests (Minimum 8)
1. Test ELO calculation - win scenario
2. Test ELO calculation - loss scenario
3. Test ELO calculation - draw scenario
4. Test streak multiplier - 3 streak
5. Test streak multiplier - 5 streak
6. Test lifeline scoring - points halved
7. Test FSM transition - START_MATCH
8. Test FSM transition - USE_LIFELINE
9. Test timer bonus calculation

---

## 8. File Structure

```
QuizBattle/
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx
│   │   ├── index.tsx (Home)
│   │   ├── leaderboard.tsx
│   │   └── profile.tsx
│   ├── (game)/
│   │   ├── _layout.tsx
│   │   ├── lobby.tsx
│   │   ├── match.tsx
│   │   ├── result.tsx
│   │   └── gameover.tsx
│   └── _layout.tsx
├── src/
│   ├── components/
│   │   ├── QuestionCard.tsx
│   │   ├── TimerBar.tsx
│   │   ├── ScoreDisplay.tsx
│   │   ├── AnswerOption.tsx
│   │   ├── LifelineButton.tsx
│   │   └── ...
│   ├── context/
│   │   ├── GameContext.tsx
│   │   └── UserContext.tsx
│   ├── hooks/
│   │   └── useGameState.ts
│   ├── utils/
│   │   ├── elo.ts
│   │   ├── scoring.ts
│   │   └── questions.ts
│   ├── data/
│   │   └── questions.json
│   └── types/
│       └── index.ts
├── __tests__/
│   ├── elo.test.ts
│   ├── scoring.test.ts
│   └── fsm.test.ts
├── package.json
└── app.json
```

---

## 9. Acceptance Criteria

1. User can start a match from home screen
2. User sees lobby while waiting for opponent
3. User can answer questions within 15 seconds
4. Timer visual feedback works correctly
5. Points calculated with time bonus and streak
6. Lifeline eliminates 2 wrong answers and halves points
7. ELO updates correctly after match
8. Match history persisted locally
9. Leaderboard shows rankings
10. Profile shows accurate stats
11. At least 8 unit tests passing
12. Navigation works with all 3 patterns