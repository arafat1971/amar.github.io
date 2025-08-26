import React, { useEffect, useState } from 'react';
import { View, Text, Button, TextInput } from 'react-native';
import { useAuth } from '@/hooks/useAuth';
import { getGoals, saveGoals } from '@/storage/goals';

export default function SettingsScreen({ navigation }: any) {
  const { userId } = useAuth();
  const [calories, setCalories] = useState('2000');
  const [protein, setProtein] = useState('120');
  const [carbs, setCarbs] = useState('220');
  const [fats, setFats] = useState('70');

  useEffect(() => {
    (async () => {
      const g = await getGoals(userId);
      if (g) {
        setCalories(String(g.calories));
        setProtein(String(g.protein));
        setCarbs(String(g.carbs));
        setFats(String(g.fats));
      }
    })();
  }, [userId]);

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Settings</Text>
      <Text style={{ marginTop: 12 }}>Goals</Text>
      <TextInput value={calories} onChangeText={setCalories} keyboardType="numeric" placeholder="Calories" style={{ borderWidth: 1, padding: 8, marginTop: 4 }} />
      <TextInput value={protein} onChangeText={setProtein} keyboardType="numeric" placeholder="Protein (g)" style={{ borderWidth: 1, padding: 8, marginTop: 4 }} />
      <TextInput value={carbs} onChangeText={setCarbs} keyboardType="numeric" placeholder="Carbs (g)" style={{ borderWidth: 1, padding: 8, marginTop: 4 }} />
      <TextInput value={fats} onChangeText={setFats} keyboardType="numeric" placeholder="Fats (g)" style={{ borderWidth: 1, padding: 8, marginTop: 4 }} />
      <View style={{ height: 8 }} />
      <Button
        title="Save Goals"
        onPress={async () => {
          await saveGoals(userId, {
            calories: Number(calories),
            protein: Number(protein),
            carbs: Number(carbs),
            fats: Number(fats),
          });
        }}
      />
      <View style={{ height: 12 }} />
      <Button title="Subscription" onPress={() => navigation.navigate('Subscription')} />
    </View>
  );
}

