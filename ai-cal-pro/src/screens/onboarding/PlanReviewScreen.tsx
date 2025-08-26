import React, { useEffect, useState } from 'react';
import { View, Text, Button } from 'react-native';
import { generateGoals } from '@/services/ai';
import { useAuth } from '@/hooks/useAuth';
import { saveGoals } from '@/storage/goals';

export default function PlanReviewScreen({ navigation, route }: any) {
  const [plan, setPlan] = useState<any>(null);
  const { userId } = useAuth();
  useEffect(() => {
    (async () => {
      const p = await generateGoals({
        goal: route.params?.goal,
        gender: route.params?.gender,
        age: Number(route.params?.age),
        heightCm: Number(route.params?.height),
        weightKg: Number(route.params?.weight),
        activity: route.params?.activity,
      });
      setPlan(p);
    })();
  }, []);

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Your Plan</Text>
      {plan ? (
        <View>
          <Text>Calories: {plan.calories}</Text>
          <Text>Protein: {plan.protein} g</Text>
          <Text>Carbs: {plan.carbs} g</Text>
          <Text>Fats: {plan.fats} g</Text>
        </View>
      ) : (
        <Text>Generating...</Text>
      )}
      <View style={{ height: 12 }} />
      <Button
        title="Save & Continue"
        onPress={async () => {
          if (plan) {
            await saveGoals(userId, plan);
          }
          navigation.replace('MainTabs');
        }}
      />
    </View>
  );
}

