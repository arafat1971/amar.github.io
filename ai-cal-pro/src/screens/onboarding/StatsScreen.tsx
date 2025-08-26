import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

export default function StatsScreen({ navigation, route }: any) {
  const [gender, setGender] = useState('female');
  const [age, setAge] = useState('30');
  const [height, setHeight] = useState('170');
  const [weight, setWeight] = useState('70');
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Your Stats</Text>
      <TextInput placeholder="Gender" value={gender} onChangeText={setGender} style={{ borderWidth: 1, marginTop: 8, padding: 8 }} />
      <TextInput placeholder="Age" value={age} onChangeText={setAge} keyboardType="numeric" style={{ borderWidth: 1, marginTop: 8, padding: 8 }} />
      <TextInput placeholder="Height (cm)" value={height} onChangeText={setHeight} keyboardType="numeric" style={{ borderWidth: 1, marginTop: 8, padding: 8 }} />
      <TextInput placeholder="Weight (kg)" value={weight} onChangeText={setWeight} keyboardType="numeric" style={{ borderWidth: 1, marginTop: 8, padding: 8 }} />
      <View style={{ height: 12 }} />
      <Button title="Next" onPress={() => navigation.navigate('Activity', { goal: route.params?.goal, gender, age, height, weight })} />
    </View>
  );
}

