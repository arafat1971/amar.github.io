import React from 'react';
import { View, Text } from 'react-native';

export default function ProgressScreen() {
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Progress</Text>
      <Text style={{ marginTop: 8 }}>
        Weekly averages and weight chart will be shown here.
      </Text>
    </View>
  );
}

