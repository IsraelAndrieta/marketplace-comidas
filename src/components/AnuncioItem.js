import { Alert, Pressable, Text, View } from 'react-native';
import { styles } from '../styles';

// Formata um valor numérico como moeda brasileira (R$ 29,90)
function formatarPreco(valor) {
  return valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

// O Firestore guarda a data como um "Timestamp". Esta função converte
// esse Timestamp para um texto de data/hora no formato brasileiro.
function formatarData(timestamp) {
  if (!timestamp || !timestamp.toDate) {
    return '';
  }
  const data = timestamp.toDate();
  return data.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function AnuncioItem({ pizza, onPress }) {
  function comprar(evento) {
    // Impede que o toque também acione o onPress do card (que abriria a
    // tela de detalhes) — queremos só o alerta.
    evento.stopPropagation();
    Alert.alert('', 'Tente novamente mais tarde');
  }

  return (
    <Pressable onPress={onPress} style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.nome} numberOfLines={1}>
          {pizza.nome}
        </Text>
        <Text style={styles.preco}>
          {typeof pizza.preco === 'number' ? formatarPreco(pizza.preco) : ''}
        </Text>
      </View>

      <Text style={styles.autorData}>
        {pizza.autorEmail ?? 'Usuário desconhecido'}
        {pizza.criadoEm ? ` • ${formatarData(pizza.criadoEm)}` : ''}
      </Text>

      {!!pizza.descricao && (
        <Text style={styles.descricao} numberOfLines={3}>
          {pizza.descricao}
        </Text>
      )}

      <Pressable style={styles.botaoComprar} onPress={comprar}>
        <Text style={styles.botaoComprarTexto}>Comprar</Text>
      </Pressable>
    </Pressable>
  );
}
