import { Button, Text, View } from 'react-native';
import { styles } from '../styles';

function formatarPreco(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function formatarData(timestamp) {
  if (!timestamp || !timestamp.toDate) return '';
  return timestamp.toDate().toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function DetailScreen({ route, navigation }) {
  const { pizza } = route.params;

  return (
    <View style={styles.containerForm}>
      <View style={styles.card}>
        <Text style={styles.nome}>{pizza.nome}</Text>
        <Text style={styles.preco}>
          {typeof pizza.preco === 'number' ? formatarPreco(pizza.preco) : ''}
        </Text>
        <Text style={styles.autorData}>
          {pizza.autorEmail ?? 'Usuário desconhecido'}
          {pizza.criadoEm ? ` • ${formatarData(pizza.criadoEm)}` : ''}
        </Text>
        <Text style={styles.descricao}>{pizza.descricao}</Text>
      </View>

      <Button title="Voltar" onPress={() => navigation.goBack()} />
    </View>
  );
}
