import React, { useState } from 'react';
import { View, Text, Button } from 'react-native';

export default function GoalScreen({ navigation }: any) {
  const [goal, setGoal] = useState<'lose' | 'maintain' | 'gain'>('maintain');
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Your Goal</Text>
      <View style={{ height: 12 }} />
      <Button title="Lose" onPress={() => setGoal('lose')} />
      <Button title="Maintain" onPress={() => setGoal('maintain')} />
      <Button title="Gain" onPress={() => setGoal('gain')} />
      <View style={{ height: 12 }} />
      <Button title="Next" onPress={() => navigation.navigate('Stats', { goal })} />
    </View>
  );
}

