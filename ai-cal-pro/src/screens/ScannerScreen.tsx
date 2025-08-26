import React, { useState, useEffect } from 'react';
import { View, Text, Button, Image } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
type BarCodeScanningResult = { data: string };
import * as ImagePicker from 'expo-image-picker';
import { identifyFoodItemsFromImage, lookupBarcode } from '@/services/ai';

export default function ScannerScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [barcode, setBarcode] = useState<string | null>(null);
  const [photo, setPhoto] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<any | null>(null);

  useEffect(() => {
    if (!permission) requestPermission();
  }, [permission]);

  if (!permission?.granted) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Text>Camera permission is required.</Text>
        <Button title="Grant" onPress={() => requestPermission()} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <CameraView
        style={{ flex: 1 }}
        barcodeScannerSettings={{ barcodeTypes: ['qr', 'ean13', 'ean8', 'upc_a', 'upc_e'] }}
        onBarcodeScanned={async (res: BarCodeScanningResult) => {
          setBarcode(res.data);
          const r = await lookupBarcode(res.data);
          setAnalysis(r);
        }}
      />
      <View style={{ padding: 12 }}>
        <Text>Scanned: {barcode ?? '—'}</Text>
        {photo && <Image source={{ uri: photo }} style={{ height: 120, marginTop: 8, borderRadius: 8 }} />}
        {analysis && (
          <Text style={{ marginTop: 8 }}>{JSON.stringify(analysis)}</Text>
        )}
        <View style={{ height: 8 }} />
        <Button
          title="Pick Image"
          onPress={async () => {
            const r = await ImagePicker.launchImageLibraryAsync({
              quality: 0.5,
              allowsEditing: false,
            });
            if (!r.canceled) {
              const uri = r.assets[0].uri;
              setPhoto(uri);
              const out = await identifyFoodItemsFromImage(uri);
              setAnalysis(out);
            }
          }}
        />
      </View>
    </View>
  );
}

