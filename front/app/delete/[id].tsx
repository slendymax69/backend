import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Todo, getTodoById, deleteTodo } from '../../src/services/api'; 

export default function DeleteScreen() {
  const { id } = useLocalSearchParams();
  const [todo, setTodo] = useState<Todo | null>(null);

  useEffect(() => {
    getTodoById(id as string).then(setTodo);
  }, [id]);

  const handleDelete = async () => {
    await deleteTodo(Number(id));
    router.replace('/'); 
  };

  if (!todo) return <ActivityIndicator size="large" style={{ flex: 1 }} />;

  return (
    <View style={styles.container}>
      <Text style={styles.warning}>¿Estás seguro de que deseas borrar esta tarea?</Text>
      
      {/* Mostrar ID */}
      <Text style={styles.label}>ID de la Tarea: {todo.id}</Text>

      {/* Nombre en un input text */}
      <Text style={styles.label}>Nombre:</Text>
      <TextInput style={styles.input} value={todo.title} editable={false} />

      {/* Descripción en un input text */}
      <Text style={styles.label}>Descripción:</Text>
      <TextInput style={styles.input} value={todo.description} editable={false} multiline />

      <View style={{ marginTop: 20 }}>
        <Button title="Confirmar Borrado" color="red" onPress={handleDelete} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  warning: { fontSize: 18, fontWeight: 'bold', color: 'red', marginBottom: 20, textAlign: 'center' },
  label: { fontSize: 16, marginBottom: 5, fontWeight: 'bold' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 15, borderRadius: 5, backgroundColor: '#e9e9e9', color: '#555' }
});