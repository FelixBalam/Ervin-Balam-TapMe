import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

export default function StatsScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  const taps = route.params?.taps ?? 0;

  return (
    <View style={styles.container}>
      <Text style={styles.result}>{taps} taps</Text>

      <Pressable
        style={styles.button}
        onPress={() => navigation.replace('Main')}
      >
        <Text style={styles.buttonText}>Volver</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#2b0441',},
  result: { fontSize: 30, marginBottom: 30, color: '#11abed', fontWeight: 'bold' },
  button: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 8,
  },
  buttonText: { color: '#fff', fontSize: 18 },
});
