import { onAuthStateChanged } from 'firebase/auth';
import { useEffect, useState } from 'react';
import { Button, Text, View } from 'react-native';
import { LoginScreen } from './LoginScreen';
import { auth } from '../firebaseConfig';
import { logout } from '../services/AuthService';
import { styles } from '../styles';

export function ProfileScreen({ navigation }) {
  const [usuario, setUsuario] = useState(auth.currentUser);

  useEffect(() => {
    // Mantém esta tela sincronizada caso o estado de login mude
    // enquanto ela estiver visível.
    const inscricao = onAuthStateChanged(auth, setUsuario);
    return inscricao;
  }, []);

  async function sair() {
    await logout();
  }

  // Caso não esteja logado: mostra o próprio formulário de login
  // (que já contém o caminho para a tela de cadastro de usuário).
  if (!usuario) {
    return <LoginScreen navigation={navigation} />;
  }

  // Caso esteja logado: e-mail + as três ações pedidas pelo enunciado.
  return (
    <View style={styles.containerForm}>
      <Text style={styles.titulo}>Meu perfil</Text>
      <Text style={styles.paragraph}>{usuario.email}</Text>

      <View style={{ marginTop: 24, gap: 12 }}>
        <Button
          title="Anunciar novo item"
          onPress={() => navigation.navigate('CadastroItem')}
        />
        <Button
          title="Ver meus anúncios"
          onPress={() => navigation.navigate('MeusAnuncios')}
        />
        <Button title="Logout" onPress={sair} color="#c0392b" />
      </View>
    </View>
  );
}
