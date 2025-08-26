import React, { useMemo } from 'react';
import { View, Text, Button } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/hooks/useAuth';
import { listMealsForDate } from '@/storage/meals';

export default function HomeScreen({ navigation }: any) {
  const { userId } = useAuth();
  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const { data: meals } = useQuery({
    queryKey: ['meals', userId, today],
    queryFn: () => listMealsForDate(userId, today),
  });

  const totals = (meals ?? []).reduce(
    (acc, m) => ({
      calories: acc.calories + (m.totalCalories || 0),
      protein: acc.protein + (m.protein || 0),
      carbs: acc.carbs + (m.carbs || 0),
      fats: acc.fats + (m.fats || 0),
    }),
    { calories: 0, protein: 0, carbs: 0, fats: 0 }
  );

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Daily Summary</Text>
      <Text>Calories eaten: {totals.calories}</Text>
      <Text>Protein: {totals.protein} g | Carbs: {totals.carbs} g | Fats: {totals.fats} g</Text>
      <View style={{ height: 16 }} />
      <Button title="Open Scanner" onPress={() => navigation.navigate('Scanner')} />
      <View style={{ height: 8 }} />
      <Button title="Manual Entry" onPress={() => navigation.navigate('ManualEntry')} />
      <View style={{ height: 8 }} />
      <Button title="Progress" onPress={() => navigation.navigate('Progress')} />
      <View style={{ height: 8 }} />
      <Button title="Settings" onPress={() => navigation.navigate('Settings')} />
    </View>
  );
}

