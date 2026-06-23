import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Header } from '../components/Header';
import { CadastroItemScreen } from '../screens/CadastroItemScreen';
import { DetailScreen } from '../screens/DetailScreen';
import { MeusAnunciosScreen } from '../screens/MeusAnunciosScreen';
import { ProfileScreen } from '../screens/ProfileScreen';

const Stack = createNativeStackNavigator();

export function ProfileStack() {
  return (
    <Stack.Navigator
      screenOptions={({ navigation }) => ({
        header: () => <Header navigation={navigation} />,
      })}
    >
      <Stack.Screen name="ProfileMain" component={ProfileScreen} />
      <Stack.Screen name="CadastroItem" component={CadastroItemScreen} />
      <Stack.Screen name="MeusAnuncios" component={MeusAnunciosScreen} />
      <Stack.Screen name="Detail" component={DetailScreen} />
    </Stack.Navigator>
  );
}
