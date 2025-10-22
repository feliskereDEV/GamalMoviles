// screens/MisViajesScreen.js
import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { leer, guardar } from '../services/storageHelper';

export default function MisViajesScreen({ navigation }) {
  //* Inicializacion de estado
  const [viajes, setViajes] = useState([]);
  //* Carga un arreglo de viajes
  const cargar = async () => {
    const v = (await leer('viajes')) || [];
    setViajes(v);
  };
  //* Cuando se monta carga los items que se cargaron en el mapa
  useEffect(() => {
    const unsub = navigation.addListener('focus', cargar);
    return unsub;
  }, [navigation]);
    //* Funcion que limpia los items
  const limpiarViajes = async () => { 
    Alert.alert('Confirmar', '¿Borrar todos los viajes?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Borrar', style: 'destructive', onPress: async () => { await guardar('viajes', []); cargar(); } }
    ]);
  };
//* Renderizado dinamico en forma de cartas 
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.desc}>{item.descripcion}</Text>
      <Text style={styles.coords}>📍 {item.lat.toFixed(5)}, {item.lon.toFixed(5)}</Text>
      <Text style={styles.fecha}>🕓 {item.fecha}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mis Viajes Guardados</Text>

      {viajes.length === 0 ? (
        <Text style={{ textAlign: 'center', color: '#64748B' }}>No hay registros aún.</Text>
      ) : (
        <FlatList
          data={viajes}
          keyExtractor={(it) => String(it.id)}
          renderItem={renderItem}
          contentContainerStyle={{ paddingVertical: 8 }}
        />
      )}

      <View style={{ height: 8 }} />
      <TouchableOpacity style={[styles.btn, styles.btnGreen]} onPress={() => navigation.navigate('NuevoViaje')}>
        <Text style={styles.btnText}>➕ Nuevo Registro</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.btn, styles.btnRed]} onPress={limpiarViajes}>
        <Text style={styles.btnText}>🗑️ Borrar Todo</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#F1F5F9' },
  title: { fontSize: 22, fontWeight: '800', color: '#8B5CF6', textAlign: 'center', marginBottom: 10 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 12, marginVertical: 6, borderWidth: 1, borderColor: '#E2E8F0' },
  desc: { fontWeight: '700', color: '#0F172A', marginBottom: 4, fontSize: 16 },
  coords: { color: '#475569' },
  fecha: { color: '#94A3B8', fontSize: 12, marginTop: 6 },
  btn: { padding: 12, borderRadius: 12, alignItems: 'center', marginTop: 8 },
  btnText: { color: '#fff', fontWeight: 'bold' },
  btnGreen: { backgroundColor: '#22C55E' },
  btnRed: { backgroundColor: '#EF4444' }
});
