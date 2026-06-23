import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Header } from '../components/Header';
import { CadastroItemScreen } from '../screens/CadastroItemScreen';
import { DetailScreen } from '../screens/DetailScreen';
import { HomeScreen } from '../screens/HomeScreen';

const Stack = createNativeStackNavigator();

export function HomeStack() {
  return (
    <Stack.Navigator
      // screenOptions aplica essa configuração a TODAS as telas deste Stack,
      // assim não precisamos repetir o header em cada uma.
      screenOptions={({ navigation }) => ({
        header: () => <Header navigation={navigation} />,
      })}
    >
      <Stack.Screen name="HomeMain" component={HomeScreen} />
      <Stack.Screen name="Detail" component={DetailScreen} />
      <Stack.Screen name="CadastroItem" component={CadastroItemScreen} />
    </Stack.Navigator>
  );
}

