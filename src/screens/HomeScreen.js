import { collection, onSnapshot, orderBy, query } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { FlatList, ScrollView, Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import { AnuncioItem } from '../components/AnuncioItem';
import { db } from '../firebaseConfig';
import { styles } from '../styles';

export function HomeScreen({ navigation }) {
  const [anuncios, setAnuncios] = useState([]);
  const [usuarioFiltro, setUsuarioFiltro] = useState('Todos');
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    const consulta = query(
      collection(db, 'pizzas'),
      orderBy('criadoEm', 'desc')
    );

    const inscricao = onSnapshot(consulta, (snapshot) => {
      const lista = [];
      const emailsVistos = new Set();

      snapshot.forEach((doc) => {
        const dado = { id: doc.id, ...doc.data() };
        lista.push(dado);
        if (dado.autorEmail) {
          emailsVistos.add(dado.autorEmail);
        }
      });

      setAnuncios(lista);
      setUsuarios(['Todos', ...Array.from(emailsVistos)]);
    });

    return () => inscricao();
  }, []);

  const anunciosFiltrados =
    usuarioFiltro === 'Todos'
      ? anuncios
      : anuncios.filter((a) => a.autorEmail === usuarioFiltro);

  return (
    <View style={styles.container}>
      {/* Filtro de usuários */}
      <View style={localStyles.filtroContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {usuarios.map((email) => (
            <TouchableOpacity
              key={email}
              style={[
                localStyles.filtroBtn,
                usuarioFiltro === email && localStyles.filtroBtnAtivo,
              ]}
              onPress={() => setUsuarioFiltro(email)}
            >
              <Text
                style={[
                  localStyles.filtroTexto,
                  usuarioFiltro === email && localStyles.filtroTextoAtivo,
                ]}
                numberOfLines={1}
              >
                {email === 'Todos' ? 'Todos' : email.split('@')[0]}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={anunciosFiltrados}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <AnuncioItem
            pizza={item}
            onPress={() => navigation.navigate('Detail', { pizza: item })}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.subtitulo}>Nenhum anúncio encontrado</Text>
        }
      />
    </View>
  );
}

const localStyles = StyleSheet.create({
  filtroContainer: {
    backgroundColor: '#fff',
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  filtroBtn: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#FF6B35',
    marginRight: 8,
    backgroundColor: '#fff',
  },
  filtroBtnAtivo: {
    backgroundColor: '#FF6B35',
  },
  filtroTexto: {
    color: '#FF6B35',
    fontSize: 13,
    fontWeight: '500',
  },
  filtroTextoAtivo: {
    color: '#fff',
  },
});
