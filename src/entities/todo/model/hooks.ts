import { useState, useEffect, useMemo, useCallback } from "react";
import { Todo, TodoStats } from "./types";
import { TodoService } from "../api/todo-service";

export const useTodos = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const todoService = useMemo(() => new TodoService(), []);

  const loadTodos = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await todoService.getAllTodos();
      setTodos(data);
    } catch (err) {
      setError("Erreur lors du chargement des tâches");
    } finally {
      setLoading(false);
    }
  }, [todoService]);

  const addTodo = useCallback(
    async (title: string) => {
      if (!title.trim()) return;

      try {
        setError(null);
        const newTodo = await todoService.createTodo({ title: title.trim() });
        setTodos((prev) => [...prev, newTodo]);
      } catch (err) {
        setError("Erreur lors de l'ajout de la tâche");
      }
    },
    [todoService]
  );

  const updateTodo = useCallback(
    async (id: string, updates: Partial<Pick<Todo, "title" | "completed">>) => {
      try {
        setError(null);
        const updatedTodo = await todoService.updateTodo({ id, ...updates });
        setTodos((prev) => prev.map((t) => (t.id === id ? updatedTodo : t)));
      } catch (err) {
        setError("Erreur lors de la mise à jour");
      }
    },
    [todoService]
  );

  const deleteTodo = useCallback(
    async (id: string) => {
      try {
        setError(null);
        await todoService.deleteTodo(id);
        setTodos((prev) => prev.filter((t) => t.id !== id));
      } catch (err) {
        setError("Erreur lors de la suppression");
      }
    },
    [todoService]
  );

  const toggleTodo = useCallback(
    async (id: string) => {
      const todo = todos.find((t) => t.id === id);
      if (todo) {
        await updateTodo(id, { completed: !todo.completed });
      }
    },
    [todos, updateTodo]
  );

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  useEffect(() => {
    loadTodos();
  }, [loadTodos]);

  const stats = useMemo(
    (): TodoStats => ({
      total: todos.length,
      completed: todos.filter((t) => t.completed).length,
      pending: todos.filter((t) => !t.completed).length,
    }),
    [todos]
  );

  const sortedTodos = useMemo(() => {
    return [...todos].sort((a, b) => {
      if (a.completed !== b.completed) {
        return a.completed ? 1 : -1;
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [todos]);

  return {
    todos: sortedTodos,
    stats,
    loading,
    error,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    clearError,
    loadTodos,
  };
};
