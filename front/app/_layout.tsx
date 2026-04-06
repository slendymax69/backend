import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Mis Tareas' }} />
      <Stack.Screen name="view/[id]" options={{ title: 'Detalles de Tarea' }} />
      <Stack.Screen name="edit/[id]" options={{ title: 'Editar Tarea' }} />
      <Stack.Screen name="delete/[id]" options={{ title: 'Borrar Tarea' }} />
    </Stack>
  );
}