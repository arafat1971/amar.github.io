import React from 'react';
import { View, Text, Button } from 'react-native';

export default function AuthScreen({ navigation }: any) {
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Welcome</Text>
      <Text>Sign in with Email/Google (stub)</Text>
      <View style={{ height: 12 }} />
      <Button title="Continue" onPress={() => navigation.navigate('Goal')} />
    </View>
  );
}

