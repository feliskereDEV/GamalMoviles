// screens/NuevoViajeScreen.js
import { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import * as Location from 'expo-location';
import { leer, guardar } from '../services/storageHelper';

export default function NuevoViajeScreen({ navigation }) {
 
 //* Inicializacion de datos
  const [descripcion, setDescripcion] = useState('');
  const [pos, setPos] = useState(null);
  //* Funcion asincrona que busca la ubicacion actual verificnado si hay permisos del usuario
  const obtenerUbicacion = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') { Alert.alert('Permiso denegado'); return; }
    const loc = await Location.getCurrentPositionAsync({});
    setPos({ lat: loc.coords.latitude, lon: loc.coords.longitude });
  };
//* Funcion asincrona para guardar los viajes, validando si hay datos faltantes, y guardarlo en una constante "nuevo"
  const guardarViaje = async () => {
    if (!descripcion.trim() || !pos) { Alert.alert('Faltan datos', 'Descripción y ubicación son obligatorias'); return; }
    const nuevo = {
      id: Date.now(),
      descripcion: descripcion.trim(),
      lat: pos.lat,
      lon: pos.lon,
      fecha: new Date().toLocaleString(),
    };
    const prev = (await leer('viajes')) || [];
    await guardar('viajes', [...prev, nuevo]);
    Alert.alert('Listo', 'Registro guardado');
    setDescripcion(''); setPos(null);
    //* Navega hacia ese nuevo viaje
    navigation.navigate('MisViajes');
  };
//* Render de viajes
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nuevo Registro de Viaje</Text>

      <TextInput
        style={styles.input}
        placeholder="Descripción del lugar o nota..."
        value={descripcion}
        onChangeText={setDescripcion}
      />

      <TouchableOpacity style={[styles.btn, styles.btnBlue]} onPress={obtenerUbicacion}>
        <Text style={styles.btnText}>📍 Obtener ubicación</Text>
      </TouchableOpacity>

      {pos && <Text style={styles.coords}>Lat: {pos.lat.toFixed(5)} | Lon: {pos.lon.toFixed(5)}</Text>}

      <TouchableOpacity style={[styles.btn, styles.btnGreen]} onPress={guardarViaje}>
        <Text style={styles.btnText}>💾 Guardar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F8FAFC' },
  title: { fontSize: 22, fontWeight: '800', color: '#0EA5E9', textAlign: 'center', marginBottom: 16 },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 10, padding: 12, marginBottom: 10 },
  btn: { padding: 12, borderRadius: 12, alignItems: 'center', marginTop: 8 },
  btnText: { color: '#fff', fontWeight: 'bold' },
  btnBlue: { backgroundColor: '#3B82F6' },
  btnGreen: { backgroundColor: '#22C55E' },
  coords: { textAlign: 'center', marginTop: 8, color: '#475569' }
});
