import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { useState } from 'react';
import { Alert, Button, Text, TextInput, View } from 'react-native';
import { auth, db } from "../firebaseConfig";
import { styles } from '../styles';

export function CadastroItemScreen({ navigation }) {
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  // Guardamos o preço como texto (TextInput sempre trabalha com texto),
  // e convertemos para número só na hora de salvar.
  const [preco, setPreco] = useState("");
  const [salvando, setSalvando] = useState(false);

  async function salvarItem() {
    // Validação simples: nome e preço são obrigatórios
    if (!nome.trim()) {
      Alert.alert("Atenção", "Informe o nome do item.");
      return;
    }

    const precoNumero = Number(preco.replace(",", "."));
    if (!preco || isNaN(precoNumero) || precoNumero <= 0) {
      Alert.alert("Atenção", "Informe um preço válido.");
      return;
    }

    try {
      setSalvando(true);
      await addDoc(collection(db, "pizzas"), {
        nome: nome.trim(),
        descricao: descricao.trim(),
        preco: precoNumero,
        // auth.currentUser sempre existe aqui, pois só é possível
        // chegar nesta tela estando logado.
        autorEmail: auth.currentUser.email,
        autorUid: auth.currentUser.uid,
        // serverTimestamp() pede para o próprio Firestore registrar o
        // horário no momento em que o documento é gravado no servidor —
        // assim todos os anúncios usam o mesmo "relógio", independente
        // do celular de quem cadastrou.
        criadoEm: serverTimestamp(),
      });
      navigation.goBack();
    } catch (error) {
      console.log("Erro ao cadastrar: ", error.message);
      Alert.alert("Erro", "Não foi possível cadastrar o item. Tente novamente.");
    } finally {
      setSalvando(false);
    }
  }

  return (
    <View style={styles.containerForm}>
      <Text style={styles.titulo}>Anunciar novo item</Text>

      <TextInput
        style={styles.input}
        placeholder="Título (ex: Pizza de Calabresa)"
        onChangeText={setNome}
        value={nome}
      />
      <TextInput
        style={[styles.input, styles.inputMultiline]}
        placeholder="Descrição detalhada"
        onChangeText={setDescricao}
        value={descricao}
        multiline
        numberOfLines={4}
      />
      <TextInput
        style={styles.input}
        placeholder="Preço (ex: 29.90)"
        onChangeText={setPreco}
        value={preco}
        keyboardType="decimal-pad"
      />
      <Button
        title={salvando ? "Salvando..." : "Salvar"}
        onPress={salvarItem}
        disabled={salvando}
      />
    </View>
  );
}
