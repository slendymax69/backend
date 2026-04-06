import express from "express";
import type { Request, Response } from "express";
import cors from "cors";


import mysql from "mysql2";

const db = mysql.createConnection({
  host: "localhost",
  user: "user",
  password: "123", 
  database: "todosdb",
});



const app = express();
app.use(cors());
app.use(express.json());

interface Todo {
  id: number;
  title: string;
  description: string;
  completed: boolean;
}

let todos: Todo[] = [];

app.get("/todos", (req, res) => {
  db.query("SELECT * FROM todos", (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: err });
    }

    res.json({ data: results }); 
  });
});
app.post("/todos", (req: Request, res: Response) => {
  const newTodo: Todo = {
    id: Date.now(),
    title: req.body.title,
    description: req.body.description,
    completed: false
  };

  todos.push(newTodo);
  res.json({ data: newTodo });
});

app.put("/todos/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);

  todos = todos.map(t =>
    t.id === id ? { ...t, ...req.body } : t
  );

  const updated = todos.find(t => t.id === id);
  res.json({ data: updated });
});

app.delete("/todos/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);
  todos = todos.filter(t => t.id !== id);
  res.json({ message: "Eliminado" });
});

app.listen(3000, () => {
  console.log("API corriendo en http://localhost:3000");
});