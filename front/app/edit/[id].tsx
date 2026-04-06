import React, { useEffect, useState } from 'react';
import { View, TextInput, Button, StyleSheet, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Todo, getTodoById, updateTodo } from '../../src/services/api';

export default function EditScreen() {
  const { id } = useLocalSearchParams();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTodoById(id as string).then(data => {
      setName(data.title);
      setDescription(data.description);
      setLoading(false);
    });
  }, [id]);

  const handleUpdate = async () => {
    
    await updateTodo(Number(id), { title : name, description : description, completed : false});
    router.replace('/');
  };

  if (loading) return <ActivityIndicator size="large" style={{ flex: 1 }} />;

  return (
    <View style={styles.container}>
      <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Nombre" />
      <TextInput style={styles.input} value={description} onChangeText={setDescription} placeholder="Descripción" multiline />
      <Button title="Guardar Cambios" onPress={handleUpdate} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 15, borderRadius: 5, backgroundColor: 'white' }
});