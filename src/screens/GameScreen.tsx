import React, { useEffect, useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

export default function GameScreen() {
  const navigation = useNavigation();
  const route = useRoute<any>();

  const nombre = route.params?.nombre ?? 'Jugador';

  const [segundos, setSegundos] = useState(10);
  const [taps, setTaps] = useState(0);
  const [activo, setActivo] = useState(true);

  useEffect(() => {
    if (!activo) return;

    if (segundos === 0) {
      setActivo(false);
      navigation.navigate('Stats', { taps });
      return;
    }

    const timer = setTimeout(() => {
      setSegundos(prev => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [segundos, activo]);

  return (
    <View style={styles.container}>
      <Text style={styles.nombre}>Tú puedes, {nombre}</Text>

      <Text style={styles.tiempo}>{segundos}</Text>

      <Pressable
        style={styles.boton}
        onPress={() => setTaps(taps + 1)}
      >
        <Text style={styles.textoBoton}>{taps}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2b0441',
  },
  nombre: {
    fontSize: 20,
    marginBottom: 20,
    color: '#ffffff',
  },
  tiempo: {
    fontSize: 40,
    marginBottom: 20,
    color: '#ffffff',
  },
  boton: {
    backgroundColor: '#e1eaf0',
    padding: 30,
    borderRadius: 10,
  },
  textoBoton: {
    color: '#00000000',
    fontSize: 24,
  },
});
