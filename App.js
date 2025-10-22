// App.js
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import InicioScreen from './screens/InicioScreen';
import PerfilScreen from './screens/PerfilScreen';
import EditarPerfilScreen from './screens/EditarPerfilScreen';
import NuevoViajeScreen from './screens/NuevoViajeScreen';
import MisViajesScreen from './screens/MisViajesScreen';
import MapaScreen from './screens/MapaScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Inicio">
        <Stack.Screen name="Inicio" component={InicioScreen} options={{ title: 'Mi Perfil Viajero' }} />
        <Stack.Screen name="Perfil" component={PerfilScreen} options={{ title: 'Perfil' }} />
        <Stack.Screen name="EditarPerfil" component={EditarPerfilScreen} options={{ title: 'Editar Perfil' }} />
        <Stack.Screen name="NuevoViaje" component={NuevoViajeScreen} options={{ title: 'Nuevo Viaje' }} />
        <Stack.Screen name="MisViajes" component={MisViajesScreen} options={{ title: 'Mis Viajes' }} />
        <Stack.Screen name="Mapa" component={MapaScreen} options={{ title: 'Mapa de Viajes' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
