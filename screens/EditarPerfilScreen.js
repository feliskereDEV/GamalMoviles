// screens/EditarPerfilScreen.js
import { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image, Alert, Modal } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as FileSystem from 'expo-file-system/legacy'; // usar legacy para moveAsync
import { leer, guardar } from '../services/storageHelper';

//* Módulo del botón "Editar Perfil"
export default function EditarPerfilScreen({ navigation }) {
  
  //* Se inicia el estado del usuario en vacio, y la foto en null.
  const [form, setForm] = useState({ nombre: '', edad: '' });
  const [fotoUri, setFotoUri] = useState(null);

  //* LLamado al los permisos de cámara al usuario
  const [perm, requestPerm] = useCameraPermissions();
  const camRef = useRef(null);
  const [showCam, setShowCam] = useState(false);
  const [ready, setReady] = useState(false);
  //* Cuando se monte el componente hacer una funcion asincrona que guarde los datos del usuario
  useEffect(() => {
    (async () => {
      const p = await leer('perfil');
      if (p) {
        setForm({ nombre: p.nombre ?? '', edad: String(p.edad ?? '') });
        setFotoUri(p.fotoUri ?? null);
      }
      if (!perm?.granted) await requestPerm();
    })();
  }, []);
//* Una funcion asincrona que retorna si no hay permisos, sino, toma una foto
  const tomarFoto = async () => {
    if (!camRef.current) return;
    try {
      const foto = await camRef.current.takePictureAsync({ quality: 0.7, skipProcessing: true });
      const destino = `${FileSystem.documentDirectory}perfil_${Date.now()}.jpg`;
      await FileSystem.moveAsync({ from: foto.uri, to: destino });
      setFotoUri(destino);
      setShowCam(false);
    } catch (e) {
      Alert.alert('Error', 'No se pudo tomar/guardar la foto');
    }
  };
//* Funcion que guarda los nombres según su tipo de dato, valida que todos lo campos sean válidos
  const guardarPerfil = async () => {
    const nombre = form.nombre.trim();
    const edadNum = Number(form.edad);
    if (!nombre || !edadNum || edadNum <= 0) {
      Alert.alert('Campos inválidos', 'Completá nombre y una edad válida (>0).');
      return;
    }
    //* Sino guarda la persistencia de datos en un perfil
    const perfil = { nombre, edad: edadNum, fotoUri, fecha: new Date().toLocaleString() };
    await guardar('perfil', perfil);
    Alert.alert('Listo', 'Perfil actualizado');
    navigation.navigate('Perfil');
  };
//* Renderizado de inputs
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Editar Perfil</Text>

      {fotoUri ? (
        <Image source={{ uri: fotoUri }} style={styles.foto} />
      ) : (
        <View style={styles.placeholder}><Text style={{ color: '#64748B' }}>Sin foto</Text></View>
      )}

      <TouchableOpacity style={[styles.btn, styles.btnTeal]} onPress={() => setShowCam(true)}>
        <Text style={styles.btnText}>📸 Tomar / Cambiar Foto</Text>
      </TouchableOpacity>

      <TextInput
        style={styles.input}
        placeholder="Nombre"
        value={form.nombre}
        onChangeText={(t) => setForm((s) => ({ ...s, nombre: t }))}
      />
      <TextInput
        style={styles.input}
        placeholder="Edad"
        keyboardType="numeric"
        value={form.edad}
        onChangeText={(t) => setForm((s) => ({ ...s, edad: t }))}
      />

      <TouchableOpacity style={[styles.btn, styles.btnGreen]} onPress={guardarPerfil}>
        <Text style={styles.btnText}>💾 Guardar</Text>
      </TouchableOpacity>

      {/* Modal de cámara para que salga el cartel de confirmar permisos al usuario */}
      <Modal visible={showCam} animationType="slide">
        <View style={{ flex: 1, backgroundColor: '#000' }}>
          {perm?.granted ? (
            <>
              <CameraView ref={camRef} style={{ flex: 1 }} onCameraReady={() => setReady(true)} />
              <View style={styles.cameraBar}>
                <TouchableOpacity style={[styles.camBtn, { backgroundColor: '#ef4444' }]} onPress={() => setShowCam(false)}>
                  <Text style={styles.camBtnText}>Cerrar</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.camBtn, { backgroundColor: ready ? '#22c55e' : '#9ca3af' }]} disabled={!ready} onPress={tomarFoto}>
                  <Text style={styles.camBtnText}>Capturar</Text>
                </TouchableOpacity>
              </View>
            </>
          ) : (
            <View style={styles.center}>
              <Text style={{ color: '#fff', marginBottom: 12 }}>Se necesita permiso de cámara</Text>
              <TouchableOpacity style={[styles.btn, styles.btnTeal]} onPress={requestPerm}>
                <Text style={styles.btnText}>Dar permiso</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </Modal>
    </View>
  );
}
//* Estilos 
const CIRCLE = 140;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F1F5F9' },
  title: { fontSize: 22, fontWeight: '800', color: '#0D9488', textAlign: 'center', marginBottom: 12 },
  foto: { width: CIRCLE, height: CIRCLE, borderRadius: CIRCLE / 2, alignSelf: 'center', borderWidth: 3, borderColor: '#94A3B8', marginBottom: 12 },
  placeholder: {
    width: CIRCLE, height: CIRCLE, borderRadius: CIRCLE / 2, alignSelf: 'center',
    backgroundColor: '#E2E8F0', borderWidth: 2, borderColor: '#CBD5E1', marginBottom: 12, alignItems: 'center', justifyContent: 'center'
  },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 10, padding: 12, marginVertical: 6 },
  btn: { padding: 12, borderRadius: 12, alignItems: 'center', marginTop: 8 },
  btnText: { color: '#fff', fontWeight: 'bold' },
  btnTeal: { backgroundColor: '#14B8A6' },
  btnGreen: { backgroundColor: '#22C55E' },
  cameraBar: {
    position: 'absolute', bottom: 24, left: 0, right: 0,
    flexDirection: 'row', justifyContent: 'space-evenly', alignItems: 'center'
  },
  camBtn: { paddingVertical: 12, paddingHorizontal: 18, borderRadius: 12 },
  camBtnText: { color: '#fff', fontWeight: 'bold' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' }
});
