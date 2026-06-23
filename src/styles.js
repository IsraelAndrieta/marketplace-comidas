import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  // Layout genérico de tela
  container: {
    flex: 1,
    backgroundColor: '#ecf0f1',
  },
  containerForm: {
    flex: 1,
    backgroundColor: '#ecf0f1',
    padding: 16,
  },

  // Textos genéricos
  titulo: {
    color: '#FF6B35',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  subtitulo: {
    color: '#888',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 24,
  },

  // Formulários (cadastro, login)
  input: {
    margin: 5,
    fontSize: 14,
    padding: 10,
    textAlign: 'left',
    backgroundColor: 'white',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  inputMultiline: {
    minHeight: 80,
    textAlignVertical: 'top',
  },

  // Card de anúncio (lista de itens)
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 10,
    marginVertical: 6,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#eee',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  nome: {
    fontSize: 16,
    fontWeight: 'bold',
    flex: 1,
    marginRight: 8,
  },
  preco: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2e7d32',
  },
  autorData: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
    marginBottom: 6,
  },
  descricao: {
    fontSize: 13,
    color: '#444',
  },
  botaoComprar: {
    backgroundColor: '#FF6B35',
    paddingVertical: 8,
    borderRadius: 6,
    marginTop: 10,
    alignItems: 'center',
  },
  botaoComprarTexto: {
    color: '#fff',
    fontWeight: 'bold',
  },

  pizzaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  paragraph: {
    margin: 5,
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'left',
  },
});
