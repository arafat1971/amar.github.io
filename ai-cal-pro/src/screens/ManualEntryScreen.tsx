import React, { useState } from 'react';
import { View, TextInput, Button, Text } from 'react-native';
import { estimateMealFromText } from '@/services/ai';

export default function ManualEntryScreen() {
  const [text, setText] = useState('a bowl of oatmeal and a coffee');
  const [result, setResult] = useState<any>(null);

  const handleEstimate = async () => {
    const r = await estimateMealFromText(text);
    setResult(r);
  };

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="Describe your meal"
        style={{ borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12 }}
      />
      <View style={{ height: 12 }} />
      <Button title="Estimate" onPress={handleEstimate} />
      <View style={{ height: 12 }} />
      {result && (
        <Text>{JSON.stringify(result, null, 2)}</Text>
      )}
    </View>
  );
}

