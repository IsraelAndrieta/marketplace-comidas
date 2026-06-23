import { useState } from 'react';
import { Alert, Button, Text, TextInput, View } from 'react-native';
import { login } from '../services/AuthService';
import { styles } from '../styles';

export function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [entrando, setEntrando] = useState(false);

  async function fazerLogin() {
    if (email === '' || senha === '') {
      Alert.alert('Atenção', 'Informe um e-mail e uma senha.');
      return;
    }

    try {
      setEntrando(true);
      await login(email, senha);
      // Não precisamos navegar manualmente para outra tela: o App.js
      // está "escutando" o estado de autenticação (onAuthStateChanged)
      // e troca automaticamente para as Tabs principais quando o login
      // for concluído com sucesso.
    } catch (error) {
      console.log('Erro no login:', error.message);
      Alert.alert('Erro ao entrar', 'E-mail ou senha incorretos.');
    } finally {
      setEntrando(false);
    }
  }

  return (
    <View style={styles.containerForm}>
      <Text style={styles.titulo}>Entrar</Text>

      <Text style={styles.paragraph}>E-mail:</Text>
      <TextInput
        style={styles.input}
        placeholder="seuemail@exemplo.com"
        placeholderTextColor="gray"
        onChangeText={setEmail}
        value={email}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <Text style={styles.paragraph}>Senha:</Text>
      <TextInput
        style={styles.input}
        secureTextEntry
        placeholder="********"
        placeholderTextColor="gray"
        onChangeText={setSenha}
        value={senha}
      />

      <Button
        title={entrando ? 'Entrando...' : 'Entrar'}
        onPress={fazerLogin}
        disabled={entrando}
      />

      <View style={{ marginTop: 16, alignItems: 'center' }}>
        <Text style={styles.paragraph}>Ainda não tem conta?</Text>
        <Button
          title="Criar uma conta"
          onPress={() => navigation.navigate('CadastroUsuario')}
        />
      </View>
    </View>
  );
}
