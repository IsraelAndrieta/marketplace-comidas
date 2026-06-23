import { NavigationContainer } from '@react-navigation/native';
import { onAuthStateChanged } from 'firebase/auth';
import { useEffect, useState } from 'react';
import { auth } from './src/firebaseConfig';
import { AuthStack } from './src/navigation/AuthStack';
import { Tabs } from './src/navigation/Tabs';

export default function App() {
  // Guarda o usuário logado (ou null se ninguém estiver logado)
  const [user, setUser] = useState(null);
  // Enquanto o Firebase ainda não respondeu se há usuário logado ou não
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    // onAuthStateChanged "escuta" mudanças de login/logout em tempo real
    const inscricao = onAuthStateChanged(auth, (usuario) => {
      setUser(usuario);
      setCarregando(false);
    });

    // Cancela a escuta quando o componente for desmontado
    return inscricao;
  }, []);

  if (carregando) {
    return null; // poderíamos colocar uma tela de splash/loading aqui
  }

  return (
    <NavigationContainer>
      {user ? <Tabs /> : <AuthStack />}
    </NavigationContainer>
  );
}
