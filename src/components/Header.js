import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

// Header reutilizável: aparece em todas as telas do app.
// - Logo do app centralizada
// - Ícone de perfil à direita, que leva o usuário para a aba "Perfil"
export function Header({ navigation }) {
  function irParaPerfil() {
    // Como as Tabs ficam "por cima" das Stacks, para navegar até a aba
    // Perfil a partir de uma tela dentro de uma Stack (Home, Detalhes, etc.)
    // usamos navigation.navigate informando o nome da Tab.
    // No AuthStack (quando o usuário ainda não está logado) não existe essa
    // rota — nesse caso a própria tela exibida já é a de Login/Perfil,
    // então simplesmente não fazemos nada.
    if (navigation.getState().routeNames.includes('Perfil')) {
      navigation.navigate('Perfil');
    }
  }

  return (
    <View style={styles.container}>
      {/* Espaço vazio à esquerda, só para ajudar a centralizar a logo */}
      <View style={styles.lado} />

      <View style={styles.logoContainer}>
        <Text style={styles.logoEmoji}>🍔</Text>
        <Text style={styles.logoTexto}>FoodMarket</Text>
      </View>

      <View style={[styles.lado, styles.ladoDireito]}>
        <Pressable onPress={irParaPerfil} hitSlop={10}>
          <Ionicons name="person-circle-outline" size={28} color="#333" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    height: 56,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  lado: {
    width: 40,
  },
  ladoDireito: {
    alignItems: 'flex-end',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  logoEmoji: {
    fontSize: 20,
  },
  logoTexto: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF6B35',
  },
});
