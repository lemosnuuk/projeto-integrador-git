import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  View,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Text,
  Alert,
} from 'react-native';
import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';

export default function NovaTarefa({ navigation, adicionarTarefa }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handlePost = () => {

    if (!title || !description) {
      Alert.alert('Erro', 'Preencha todos os campos obrigatórios.');
      return;
    }

    const NovaTarefa = {
      id: Date.now(),
      titulo: title,
      descricao: description,
      status: 'Aberto',
    };

    adicionarTarefa(NovaTarefa); // salva no estado global

    // Resetar campos
    setTitle('');
    setDescription('');
    // Voltar para a tela principal (lista)
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Text style={styles.title}>Nova Tarefa</Text>

      <View style={styles.card}>
        <TouchableOpacity style={styles.closeButton} onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={20} color="#fff" />
        </TouchableOpacity>

        {/* Campo de Título */}
        <View style={styles.inputRow}>
          <FontAwesome5 name="exclamation" size={23} color="#fff" style={styles.icon} />
          <TextInput
            placeholder="Título da Tarefa"
            placeholderTextColor="#ccc"
            style={styles.input}
            value={title}
            onChangeText={setTitle}
          />
        </View>

        {/* Campo de Descrição */}
        <View style={styles.inputRow}>
          <FontAwesome5 name="align-left" size={18} color="#fff" style={styles.icon} />
          <TextInput
            placeholder="O que ser feito?"
            placeholderTextColor="#ccc"
            style={styles.input}
            value={description}
            onChangeText={setDescription}
            multiline
          />
        </View>

          <TouchableOpacity style={styles.postButton} onPress={handlePost}>
            <Text style={styles.postButtonText}>Postar</Text>
          </TouchableOpacity>
        </View>

      <TouchableOpacity
        style={styles.floatingButton}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="home" size={28} color="#fff" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#e0e0e0',
    padding: 16,
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  card: {
    width: '100%',
    backgroundColor: '#2c423f',
    borderRadius: 16,
    padding: 16,
    position: 'relative',
  },
  closeButton: {
    position: 'absolute',
    top: 12,
    left: 12,
    zIndex: 10,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 16,
  },
  icon: {
    marginTop: 6,
    marginRight: 8,
  },
  input: {
    color: '#fff',
    flex: 1,
    fontSize: 16,
    minHeight: 40,
    textAlignVertical: 'top',
    borderBottomWidth: 1,
    borderColor: '#444',
    marginBottom: 12,
  },
  postButton: {
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 14,
    marginLeft: 'auto',
    marginTop: 6,
  },
  postButtonText: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  floatingButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: '#2c423f',
    borderRadius: 50,
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
});
