import React, { useState, useEffect, useRef, useCallback } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { useGame, TIME_LIMIT, TOTAL_ROUNDS } from '../src/context/GameContext';
import { QuestionCard, AnswerOption, LifelineButton, ScoreDisplay, TimerBar } from '../src/components';
import { Colors, Spacing, FontSize } from '../src/constants/theme';

export default function MatchScreen() {
  const router = useRouter();
  const { state, dispatch } = useGame();
  const { player, opponent, currentQuestion, currentRound, lifelineUsed, eliminatedOptions } = state;
  
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [timeRemaining, setTimeRemaining] = useState(TIME_LIMIT);
  const [showResult, setShowResult] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startTimer = useCallback(() => {
    setTimeRemaining(TIME_LIMIT);
    timerRef.current = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          handleTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, []);

  useEffect(() => {
    if (state.gameState === 'MATCH_START') {
      startTimer();
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [state.gameState, currentRound]);

  const handleTimeout = () => {
    dispatch({ type: 'TIMEOUT' });
    setShowResult(true);
    setTimeout(() => {
      dispatch({ type: 'NEXT_ROUND' });
      if (currentRound + 1 >= TOTAL_ROUNDS) {
        router.replace('/gameover');
      } else {
        setShowResult(false);
        setSelectedAnswer(null);
        startTimer();
      }
    }, 2000);
  };

  const handleAnswer = (answer: number) => {
    if (selectedAnswer !== null) return;
    
    if (timerRef.current) clearInterval(timerRef.current);
    
    setSelectedAnswer(answer);
    dispatch({ type: 'SUBMIT_ANSWER', answer, timeRemaining });
    setShowResult(true);

    setTimeout(() => {
      if (currentRound + 1 >= TOTAL_ROUNDS) {
        dispatch({ type: 'NEXT_ROUND' });
        router.replace('/gameover');
      } else {
        dispatch({ type: 'NEXT_ROUND' });
        setShowResult(false);
        setSelectedAnswer(null);
        startTimer();
      }
    }, 2000);
  };

  const handleLifeline = () => {
    dispatch({ type: 'USE_LIFELINE' });
  };

  if (!currentQuestion) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Loading question...</Text>
      </View>
    );
  }

  const isCorrect = selectedAnswer === currentQuestion.correctIndex;
  const isTimedOut = selectedAnswer === -1;

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <ScoreDisplay player={player} isPlayer={true} />
          <Text style={styles.vsText}>VS</Text>
          <ScoreDisplay player={opponent} isPlayer={false} />
        </View>

        <View style={styles.roundInfo}>
          <Text style={styles.roundText}>
            Round {currentRound + 1}/{TOTAL_ROUNDS}
          </Text>
        </View>

        <TimerBar
          duration={TIME_LIMIT}
          isActive={state.gameState === 'MATCH_START' || state.gameState === 'ROUND_QUESTION'}
          onTimeout={handleTimeout}
        />

        <QuestionCard question={currentQuestion} />

        <View style={styles.optionsContainer}>
          {currentQuestion.options.map((option, index) => {
            const isEliminated = eliminatedOptions.includes(index);
            return (
              <AnswerOption
                key={index}
                label={['A', 'B', 'C', 'D'][index]}
                text={option}
                index={index}
                isSelected={selectedAnswer === index}
                isCorrect={currentQuestion.correctIndex === index}
                isRevealed={showResult}
                isDisabled={selectedAnswer !== null}
                isEliminated={isEliminated}
                onPress={handleAnswer}
              />
            );
          })}
        </View>

        {showResult && (
          <View style={styles.resultContainer}>
            <Text style={[styles.resultText, { color: isTimedOut ? Colors.error : (isCorrect ? Colors.accent : Colors.error) }]}>
              {isTimedOut ? 'Time\'s Up!' : (isCorrect ? 'Correct!' : 'Wrong!')}
            </Text>
            {!isTimedOut && (
              <Text style={styles.pointsText}>
                +{state.roundPoints} points
              </Text>
            )}
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <LifelineButton isUsed={lifelineUsed} onUse={handleLifeline} disabled={selectedAnswer !== null} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: Spacing.md,
  },
  header: {
    marginBottom: Spacing.md,
  },
  vsText: {
    color: Colors.textSecondary,
    fontSize: FontSize.body,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: Spacing.xs,
  },
  roundInfo: {
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  roundText: {
    color: Colors.textPrimary,
    fontSize: FontSize.h3,
    fontWeight: 'bold',
  },
  optionsContainer: {
    marginTop: Spacing.md,
  },
  resultContainer: {
    alignItems: 'center',
    marginTop: Spacing.lg,
  },
  resultText: {
    fontSize: FontSize.h2,
    fontWeight: 'bold',
  },
  pointsText: {
    color: Colors.gold,
    fontSize: FontSize.h3,
    fontWeight: 'bold',
    marginTop: Spacing.xs,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    padding: Spacing.md,
    backgroundColor: Colors.surface,
  },
  loadingText: {
    color: Colors.textPrimary,
    fontSize: FontSize.body,
    textAlign: 'center',
    marginTop: Spacing.xl,
  },
});