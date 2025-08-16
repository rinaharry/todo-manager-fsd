import { Todo, CreateTodoRequest, UpdateTodoRequest } from "../model/types";

export class TodoService {
  private todos: Todo[] = [
    {
      id: "1",
      title: "Apprendre React avec FSD",
      completed: false,
      createdAt: new Date("2024-01-15"),
      updatedAt: new Date("2024-01-15"),
    },
    {
      id: "2",
      title: "Implémenter la séparation vue/logique",
      completed: true,
      createdAt: new Date("2024-01-16"),
      updatedAt: new Date("2024-01-16"),
    },
  ];

  private delay = (ms: number) =>
    new Promise((resolve) => setTimeout(resolve, ms));

  async getAllTodos(): Promise<Todo[]> {
    await this.delay(300);
    return [...this.todos];
  }

  async createTodo(data: CreateTodoRequest): Promise<Todo> {
    await this.delay(200);
    const now = new Date();
    const newTodo: Todo = {
      id: Date.now().toString(),
      title: data.title,
      completed: false,
      createdAt: now,
      updatedAt: now,
    };
    this.todos.push(newTodo);
    return newTodo;
  }

  async updateTodo(data: UpdateTodoRequest): Promise<Todo> {
    await this.delay(150);
    const todoIndex = this.todos.findIndex((t) => t.id === data.id);
    if (todoIndex === -1) throw new Error("Todo not found");

    this.todos[todoIndex] = {
      ...this.todos[todoIndex],
      ...data,
      updatedAt: new Date(),
    };
    return this.todos[todoIndex];
  }

  async deleteTodo(id: string): Promise<void> {
    await this.delay(100);
    this.todos = this.todos.filter((t) => t.id !== id);
  }
}
