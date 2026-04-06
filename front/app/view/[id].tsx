import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Todo, getTodoById } from '../../src/services/api';

export default function ViewScreen() {
  const { id } = useLocalSearchParams();
  const [todo, setTodo] = useState<Todo | null>(null);

useEffect(() => {
  if (!id) return;

  const parsedId = Array.isArray(id) ? id[0] : id;

  getTodoById(Number(parsedId))
    .then(setTodo)
    .catch(err => {
      console.error("Error al obtener todo:", err);
    });

}, [id]);

  if (!todo) return <ActivityIndicator size="large" style={{ flex: 1 }} />;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>ID:</Text>
      <Text style={styles.text}>{todo.id}</Text>

      <Text style={styles.label}>Nombre:</Text>
      <Text style={styles.text}>{todo.title}</Text>

      <Text style={styles.label}>Descripción:</Text>
      <Text style={styles.text}>{todo.description || 'Sin descripción'}</Text>

      <Text style={styles.label}>Estado:</Text>
      <Text style={styles.text}>{todo.completed ? '✅ Completada' : '⏳ Pendiente'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: 'white' },
  label: { fontSize: 14, color: 'gray', marginTop: 15 },
  text: { fontSize: 18, fontWeight: 'bold', marginTop: 5 }
});