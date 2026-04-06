const API_URL = "http://localhost:3000/todos";

export interface Todo {
  id: number;
  title: string;       
  description: string;
  completed: boolean;
}

export const fetchTodos = async (): Promise<Todo[]> => {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error('Error al obtener tareas');
  const json = await res.json();
  return json.data || []; 
};


export const createTodo = async (todo: { name: string; description: string }): Promise<Todo> => {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ 
      title: todo.name,       
      description: todo.description || "" 
    }),
  });

  if (!res.ok) {
    const errorLog = await res.json();
    console.error("Error del servidor (400):", errorLog);
    throw new Error('Error al crear tarea');
  }
  const json = await res.json();
  return json.data;
};



export const updateTodo = async (id: number, updates: Partial<Todo>): Promise<Todo> => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
     },
    body: JSON.stringify(updates),
  });
  
  if (!res.ok) {
    const errorBody = await res.json();
    console.error("Error en la actualización:", errorBody);
    throw new Error('Error al actualizar');
  }
  const json = await res.json();
  return json.data;
};


export const deleteTodo = async (id: number): Promise<void> => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Error al eliminar');
};


export const getTodoById = async (id: string | number): Promise<Todo> => {
  const res = await fetch(`${API_URL}/${id}`);
  if (!res.ok) throw new Error('Tarea no encontrada');
  const json = await res.json();
  return json.data;
};