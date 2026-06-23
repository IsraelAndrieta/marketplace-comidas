import { collection, onSnapshot, orderBy, query, where } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { FlatList, Text, View } from 'react-native';
import { AnuncioItem } from '../components/AnuncioItem';
import { auth, db } from '../firebaseConfig';
import { styles } from '../styles';

export function MeusAnunciosScreen({ navigation }) {
  const [anuncios, setAnuncios] = useState([]);

  useEffect(() => {
    // where() filtra só os documentos cujo autorUid é o do usuário logado.
    const consulta = query(
      collection(db, 'pizzas'),
      where('autorUid', '==', auth.currentUser.uid),
      orderBy('criadoEm', 'desc')
    );

    const inscricao = onSnapshot(consulta, (snapshot) => {
      const lista = [];
      snapshot.forEach((doc) => {
        lista.push({ id: doc.id, ...doc.data() });
      });
      setAnuncios(lista);
    });

    return () => inscricao();
  }, []);

  return (
    <View style={styles.container}>
      <FlatList
        data={anuncios}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <AnuncioItem
            pizza={item}
            onPress={() => navigation.navigate('Detail', { pizza: item })}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.subtitulo}>Você ainda não tem anúncios</Text>
        }
      />
    </View>
  );
}
