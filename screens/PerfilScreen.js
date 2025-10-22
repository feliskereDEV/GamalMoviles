// screens/PerfilScreen.js
import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import * as Location from 'expo-location';
import { leer, guardar } from '../services/storageHelper';

export default function PerfilScreen({ navigation }) {
  const [perfil, setPerfil] = useState(null);
  const [coords, setCoords] = useState(null);
  //* Modulo principal que consume funciones de editarPerfilScreen
  //* Al cargar busca el perfil del usuario con las coordenadas
  useEffect(() => {
    const cargar = async () => {
      const p = await leer('perfil');
      setPerfil(p);
      const c = await leer('coords');
      setCoords(c);
    };
    const unsub = navigation.addListener('focus', cargar);
    return unsub;
  }, [navigation]);
  //* Funcion de validacion para obtener la ubicacion
  const obtenerUbicacion = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') { alert('Permiso de ubicación denegado'); return; }
    const loc = await Location.getCurrentPositionAsync({});
    const simple = { latitude: loc.coords.latitude, longitude: loc.coords.longitude, timestamp: new Date().toLocaleString() };
    setCoords(simple);
    await guardar('coords', simple);
  };
  //*Render del perfil
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mi Perfil</Text>

      {perfil?.fotoUri ? (
        <Image source={{ uri: perfil.fotoUri }} style={styles.foto} />
      ) : (
        <View style={styles.placeholder}><Text style={{ color: '#64748B' }}>Sin foto</Text></View>
      )}

      <Text style={styles.text}>Nombre: <Text style={styles.bold}>{perfil?.nombre ?? '—'}</Text></Text>
      <Text style={styles.text}>Edad: <Text style={styles.bold}>{perfil?.edad ?? '—'}</Text></Text>

      <View style={{ height: 8 }} />

      <TouchableOpacity style={[styles.btn, styles.btnBlue]} onPress={obtenerUbicacion}>
        <Text style={styles.btnText}>📍 Obtener ubicación actual</Text>
      </TouchableOpacity>

      {coords && (
        <Text style={styles.coords}>
          Lat: {coords.latitude?.toFixed(5)} | Lon: {coords.longitude?.toFixed(5)} {'\n'}📅 {coords.timestamp}
        </Text>
      )}

      <TouchableOpacity style={[styles.btn, styles.btnOrange]} onPress={() => navigation.navigate('EditarPerfil')}>
        <Text style={styles.btnText}>✏️ Editar Perfil</Text>
      </TouchableOpacity>
    </View>
  );
}

const CIRCLE = 150;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, alignItems: 'center', backgroundColor: '#F8FAFC' },
  title: { fontSize: 24, fontWeight: '800', color: '#0EA5E9', marginVertical: 12 },
  foto: { width: CIRCLE, height: CIRCLE, borderRadius: CIRCLE / 2, borderWidth: 3, borderColor: '#CBD5E1', marginBottom: 12 },
  placeholder: {
    width: CIRCLE, height: CIRCLE, borderRadius: CIRCLE / 2, borderWidth: 2, borderColor: '#CBD5E1',
    backgroundColor: '#E2E8F0', alignItems: 'center', justifyContent: 'center', marginBottom: 12
  },
  text: { fontSize: 16, color: '#334155', marginVertical: 2 },
  bold: { fontWeight: '700', color: '#111827' },
  coords: { marginTop: 10, textAlign: 'center', color: '#475569' },
  btn: { padding: 12, borderRadius: 12, alignItems: 'center', marginTop: 10, width: '90%' },
  btnText: { color: '#fff', fontWeight: 'bold' },
  btnBlue: { backgroundColor: '#0EA5E9' },
  btnOrange: { backgroundColor: '#FB923C' },
});
