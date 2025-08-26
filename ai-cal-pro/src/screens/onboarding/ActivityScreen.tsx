import React, { useState } from 'react';
import { View, Text, Button } from 'react-native';

export default function ActivityScreen({ navigation, route }: any) {
  const [activity, setActivity] = useState<'sedentary' | 'light' | 'moderate' | 'active' | 'very_active'>('moderate');
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Activity Level</Text>
      <View style={{ height: 12 }} />
      <Button title="Sedentary" onPress={() => setActivity('sedentary')} />
      <Button title="Light" onPress={() => setActivity('light')} />
      <Button title="Moderate" onPress={() => setActivity('moderate')} />
      <Button title="Active" onPress={() => setActivity('active')} />
      <Button title="Very Active" onPress={() => setActivity('very_active')} />
      <View style={{ height: 12 }} />
      <Button title="Next" onPress={() => navigation.navigate('PlanReview', { ...route.params, activity })} />
    </View>
  );
}

