import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Header } from '../components/Header';
import { CadastroUsuarioScreen } from '../screens/CadastroUsuarioScreen';
import { LoginScreen } from "../screens/LoginScreen";

const Stack = createNativeStackNavigator();

export function AuthStack() {
    return (
        <Stack.Navigator
            screenOptions={({ navigation }) => ({
                header: () => <Header navigation={navigation} />,
            })}
        >
            <Stack.Screen
                name="Login"
                component={LoginScreen}
            />
            <Stack.Screen
                name="CadastroUsuario"
                component={CadastroUsuarioScreen}
            />
        </Stack.Navigator>
    );
}