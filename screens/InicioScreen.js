// screens/InicioScreen.js
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { limpiarTodo } from '../services/storageHelper';

export default function InicioScreen({ navigation }) {
  //* Llama a la funcion limpiarTodo() para resetear el usuario.
  const resetear = async () => {
    await limpiarTodo();
    Alert.alert('Listo', 'Se borraron todos los datos locales');
  };
  //* Renderizado de todos los botones del menú principal
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🌍 Mi Perfil Viajero</Text>
      <Text style={styles.subtitle}>Bienvenida/o. Elegí una opción:</Text>

      <TouchableOpacity style={[styles.btn, styles.btnGreen]} onPress={() => navigation.navigate('Perfil')}>
        <Text style={styles.btnText}>👤 Ver Perfil</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.btn, styles.btnOrange]} onPress={() => navigation.navigate('EditarPerfil')}>
        <Text style={styles.btnText}>✏️ Editar Perfil</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.btn, styles.btnBlue]} onPress={() => navigation.navigate('NuevoViaje')}>
        <Text style={styles.btnText}>➕ Nuevo Registro de Viaje</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.btn, styles.btnPurple]} onPress={() => navigation.navigate('MisViajes')}>
        <Text style={styles.btnText}>🧳 Mis Viajes</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.btn, styles.btnTeal]} onPress={() => navigation.navigate('Mapa')}>
        <Text style={styles.btnText}>🗺️ Ver Mapa</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.btn, styles.btnRed]} onPress={resetear}>
        <Text style={styles.btnText}>🗑️ Resetear Datos</Text>
      </TouchableOpacity>
    </View>
  );
}

const base = {
  btn: { padding: 14, borderRadius: 12, width: '80%', alignItems: 'center', marginVertical: 6 },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F3F7FA', padding: 20 },
  title: { fontSize: 28, fontWeight: '800', color: '#0E7490', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#64748B', marginBottom: 18 },
  btn: base.btn,
  btnText: base.btnText,
  btnGreen: { backgroundColor: '#22C55E' },
  btnOrange: { backgroundColor: '#FB923C' },
  btnBlue: { backgroundColor: '#3B82F6' },
  btnPurple: { backgroundColor: '#8B5CF6' },
  btnTeal: { backgroundColor: '#14B8A6' },
  btnRed: { backgroundColor: '#EF4444', marginTop: 10 },
});
