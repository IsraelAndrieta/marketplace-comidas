import { useState } from 'react';
import { Alert, Button, Text, TextInput, View } from 'react-native';
import { cadastrar } from '../services/AuthService';
import { styles } from '../styles';

export function CadastroUsuarioScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [cadastrando, setCadastrando] = useState(false);

  async function fazerCadastro() {
    if (email === '' || senha === '') {
      Alert.alert('Atenção', 'Informe um e-mail e uma senha.');
      return;
    }
    if (senha.length < 6) {
      Alert.alert('Atenção', 'A senha precisa ter pelo menos 6 caracteres.');
      return;
    }

    try {
      setCadastrando(true);
      await cadastrar(email, senha);
      // Assim que a conta é criada, o Firebase já autentica o usuário
      // automaticamente — o App.js detecta isso e leva para as Tabs.
    } catch (error) {
      console.log('Erro no cadastro:', error.message);
      Alert.alert('Erro ao cadastrar', 'Não foi possível criar a conta. Verifique os dados e tente novamente.');
    } finally {
      setCadastrando(false);
    }
  }

  return (
    <View style={styles.containerForm}>
      <Text style={styles.titulo}>Criar conta</Text>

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

      <Text style={styles.paragraph}>Senha (mín. 6 caracteres):</Text>
      <TextInput
        style={styles.input}
        secureTextEntry
        placeholder="********"
        placeholderTextColor="gray"
        onChangeText={setSenha}
        value={senha}
      />

      <Button
        title={cadastrando ? 'Criando conta...' : 'Criar conta'}
        onPress={fazerCadastro}
        disabled={cadastrando}
      />

      <View style={{ marginTop: 16 }}>
        <Button title="Voltar para o login" onPress={() => navigation.goBack()} />
      </View>
    </View>
  );
}
