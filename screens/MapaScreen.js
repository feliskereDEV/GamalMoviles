// screens/MapaScreen.js
import { useEffect, useState } from 'react';
import { View, ActivityIndicator, StyleSheet, Text } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';
import { leer } from '../services/storageHelper';

export default function MapaScreen() {
  //* Inicializacion de estados en arreglo y null.
  const [region, setRegion] = useState(null);
  const [viajes, setViajes] = useState([]);
    //* Cuando se monta el componente que valida que esten los permisos, y si lo está cambia el estado de la region con sus coordenadas, y sino deja unas coordenadas por defecto.
  useEffect(() => {
    (async () => {
      
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        const loc = await Location.getCurrentPositionAsync({});
        setRegion({
          latitude: loc.coords.latitude,
          longitude: loc.coords.longitude,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        });
      } else {
        // región por defecto (ej: Obelisco Bs.As.)
        setRegion({
          latitude: -34.6037,
          longitude: -58.3816,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        });
      }

      const v = (await leer('viajes')) || [];
      setViajes(v);
    })();
  }, []);

  if (!region) return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  //* Render del mapa
  return (
    <View style={styles.container}>
      <MapView style={styles.map} initialRegion={region}>
        {viajes.length === 0 ? null : viajes.map((v) => (
          <Marker
            key={v.id}
            coordinate={{ latitude: v.lat, longitude: v.lon }}
            title={v.descripcion}
            description={`📅 ${v.fecha}`}
          />
        ))}
      </MapView>
      {viajes.length === 0 && <Text style={styles.empty}>No hay viajes para mostrar</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
  empty: {
    position: 'absolute', bottom: 20, alignSelf: 'center',
    backgroundColor: 'rgba(15, 23, 42, 0.8)', color: '#fff', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12
  }
});
