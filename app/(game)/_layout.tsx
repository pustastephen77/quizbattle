import React from 'react';
import { Stack } from 'expo-router';
import { Colors } from '../../src/constants/theme';

export default function GameLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: Colors.background },
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="lobby" />
      <Stack.Screen name="match" />
      <Stack.Screen name="result" />
      <Stack.Screen name="gameover" />
    </Stack>
  );
}