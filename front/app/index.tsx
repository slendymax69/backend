import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { Todo, fetchTodos, createTodo, updateTodo } from '../src/services/api'; 
import Checkbox from 'expo-checkbox';

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [name, setName] = useState('');

  const loadTodos = async () => {
  try {
    const data = await fetchTodos();
    console.log("Tareas cargadas:", data);
    setTodos(data || []); 
  } catch (error) {
    console.error("Error en la carga:", error);
  }
};

  useEffect(() => {
    loadTodos();
  }, []);

  const handleAdd = async () => {
    if (!name.trim()) return;
    await createTodo({ name, description: "" }); 
    setName('');
    loadTodos();
  };

  const handleToggleCompleted = async (todo: Todo) => {
  try {
    const newStatus = !todo.completed;
    
    setTodos(prevTodos => prevTodos.map(t => t.id === todo.id ? {...t, completed : newStatus} : t));
    await updateTodo(todo.id, {...todo,completed : newStatus})
  } catch (error) {
    loadTodos();
    alert("No se pudo sincronizar con el servidor")
    console.error("Error al marcar el checkbox: ", error );
  }
};

  const renderItem = ({ item }: { item: Todo }) => (
  <View style={styles.card}>
    <View style={styles.todoRow}>
      {/* 2. Reemplaza el Switch por el Checkbox */}
      <Checkbox
        style={styles.checkbox}
        value={item.completed}
        onValueChange={() => handleToggleCompleted(item)}
        color={item.completed ? '#4630EB' : undefined}
      />
      <Text style={[styles.title, item.completed && styles.completedText]}>
        {item.title}
      </Text>
    </View>
    
    <View style={styles.actions}>
      <Button title="VER" onPress={() => router.push(`/view/${item.id}`)} />
      <Button title="EDITAR" onPress={() => router.push(`/edit/${item.id}`)} />
      <Button title="BORRAR" color="red" onPress={() => router.push(`/delete/${item.id}`)} />
    </View>
  </View>
);

  return (
    <View style={styles.container}>
      {/* Input y Botón en la misma línea */}
      <View style={styles.inputRow}>
        <TextInput 
          placeholder="Nueva tarea..." 
          value={name} 
          onChangeText={setName} 
          style={styles.input} 
        />
        <View style={styles.buttonWrapper}>
          <Button title="Enviar" onPress={handleAdd} />
        </View>
      </View>

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={styles.empty}>No hay tareas pendientes</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  checkbox: {
    marginRight : 10,
    width : 20,
    height : 20
  },

  container: { flex: 1, padding: 15, backgroundColor: '#f0f0f0' },
  inputRow: { 
    flexDirection: 'row', 
    marginBottom: 20, 
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 10,
    elevation: 2
  },
  input: { 
    flex: 1, 
    borderWidth: 1, 
    borderColor: '#ddd', 
    padding: 8, 
    marginRight: 10, 
    borderRadius: 5 
  },
  buttonWrapper: {
    width: 80, 
  },
  card: { 
    backgroundColor: 'white', 
    padding: 12, 
    borderRadius: 8, 
    marginBottom: 10,
    borderLeftWidth: 5,
    borderLeftColor: '#2196F3'
  },
  todoRow: 
  { 
    flexDirection: 'row',
     alignItems: 'center',
     marginBottom : 5
  },
  title: { fontSize: 16, marginLeft: 10, fontWeight: '500', flex: 1 },
  completedText: { textDecorationLine: 'line-through', color: 'gray' },
  actions: { 
    flexDirection: 'row', 
    justifyContent: 'flex-end', 
    marginTop: 10, 
    gap: 10 
  },
  empty: { textAlign: 'center', marginTop: 50, color: '#999' }
});