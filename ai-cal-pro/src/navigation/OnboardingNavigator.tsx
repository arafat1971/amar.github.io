import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AuthScreen from '@/screens/onboarding/AuthScreen';
import GoalScreen from '@/screens/onboarding/GoalScreen';
import StatsScreen from '@/screens/onboarding/StatsScreen';
import ActivityScreen from '@/screens/onboarding/ActivityScreen';
import PlanReviewScreen from '@/screens/onboarding/PlanReviewScreen';

export type OnboardingStackParamList = {
  Auth: undefined;
  Goal: undefined;
  Stats: undefined;
  Activity: undefined;
  PlanReview: undefined;
};

const Stack = createNativeStackNavigator<OnboardingStackParamList>();

export default function OnboardingNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Auth" component={AuthScreen} options={{ title: 'Sign In' }} />
      <Stack.Screen name="Goal" component={GoalScreen} options={{ title: 'Your Goal' }} />
      <Stack.Screen name="Stats" component={StatsScreen} options={{ title: 'Your Stats' }} />
      <Stack.Screen name="Activity" component={ActivityScreen} options={{ title: 'Activity Level' }} />
      <Stack.Screen name="PlanReview" component={PlanReviewScreen} options={{ title: 'Your Plan' }} />
    </Stack.Navigator>
  );
}

