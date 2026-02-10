import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function MainScreen() {
  const navigation = useNavigation<any>();
  const [nombre, setNombre] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>TapMe</Text>

      <TextInput

        placeholder="Ingresa tu nombre"
        value={nombre}
        onChangeText={setNombre}
        style={styles.input}
      />

      <Pressable
        style={styles.button}
    
        onPress={() => navigation.navigate('Game', { nombre })}
      >
        <Text style={styles.buttonText}>Jugar</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#2b0441',},
  title: { fontSize: 28, marginBottom: 20, color: '#11abed', fontWeight: 'bold' },
  nombre: {
    fontSize: 20,
    marginBottom: 20,
    color: '#ffffff',
  },
  input: {
    width: '80%',
    borderWidth: 2,
    borderRadius: 10,
    padding: 12,
    marginBottom: 20,
    backgroundColor: '#5963630e',
    borderColor: '#1c78d4',
  },
  button: {
    backgroundColor: '#1c78d4',
    padding: 18,
    borderRadius: 8,
  },
  buttonText: { color: '#ffffff', fontSize: 18 },
  
});
