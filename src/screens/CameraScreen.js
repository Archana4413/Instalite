import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Camera, useCameraDevices } from 'react-native-vision-camera';

export default function CameraScreen({ navigation }) {
  const devices = useCameraDevices();
  const device = devices.back;

  const [permission, setPermission] = useState(false);

  useEffect(() => {
    (async () => {
      const status = await Camera.requestCameraPermission();
      setPermission(status === 'authorized');
    })();
  }, []);

  if (!device || !permission) {
    return <Text style={{ color: '#fff', flex: 1, textAlign: 'center', textAlignVertical: 'center' }}>Loading Camera...</Text>;
  }

  return (
    <View style={{ flex: 1 }}>
      <Camera style={{ flex: 1 }} device={device} isActive={true} />

      <TouchableOpacity
        style={{ position: 'absolute', bottom: 50, alignSelf: 'center' }}
      >
        <Text style={{ color: '#fff', fontSize: 20 }}>Capture</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={{ position: 'absolute', top: 50, left: 20 }}
      >
        <Text style={{ color: '#fff', fontSize: 20 }}>Close</Text>
      </TouchableOpacity>
    </View>
  );
}