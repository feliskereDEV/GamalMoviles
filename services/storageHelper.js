// services/storageHelper.js
import AsyncStorage from '@react-native-async-storage/async-storage';
//* Funcion para guardar en AsyncStorage 
export async function guardar(clave, valor) {
  try { await AsyncStorage.setItem(clave, JSON.stringify(valor)); }
  catch (e) { console.error('Error guardando', clave, e); }
}
//* Funcion para leer items en AsyncStore
export async function leer(clave) {
  try {
    const raw = await AsyncStorage.getItem(clave);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    console.error('Error leyendo', clave, e);
    return null;
  }
}
//* Funcion para resetear todo el perfil e informacion del usuario.
export async function limpiarTodo() {
  try { await AsyncStorage.clear(); } catch (e) { console.error('Error limpiando', e); }
}
