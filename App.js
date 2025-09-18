import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ListaTarefa from './ListaTarefa';
import NovaTarefa from './NovaTarefa';
import DetalhesTarefa from './DetalhesTarefa';

const Stack = createNativeStackNavigator();

export default function App() {
  const [Tarefas, setTarefas] = useState([]);

  const adicionarTarefa = (Tarefa) => {
    setTarefas((prev) => [Tarefa, ...prev]);
  };

  const atualizarStatus = (id, novoStatus) => {
    setTarefas((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: novoStatus } : item
      )
    );
  };

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="ListaTarefa">
        <Stack.Screen name="ListaTarefa" options={{ title: 'Lista de Tarefas' }}>
          {props => (
            <ListaTarefa
              {...props}
              Tarefas={Tarefas}
              atualizarStatus={atualizarStatus}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="NovaTarefa" options={{ title: 'Nova Tarefa' }}>
          {props => (
            <NovaTarefa
              {...props}
              adicionarTarefa={adicionarTarefa}
            />
          )}
        </Stack.Screen>

        <Stack.Screen
          name="DetalhesTarefa"
          options={{ title: 'Detalhes da Tarefa' }}
        >
          {props => (
            <DetalhesTarefa
              {...props}
              atualizarStatus={atualizarStatus}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
