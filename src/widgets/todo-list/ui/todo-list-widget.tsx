import { memo } from "react";
import { Todo } from "../../../entities/todo/model/types";
import { TodoItem } from "../../../entities/todo/ui/todo-item/todo-item";

interface TodoListWidgetProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: { title: string }) => void;
}

export const TodoListWidget = memo<TodoListWidgetProps>(
  ({ todos, onToggle, onDelete, onUpdate }) => {
    if (todos.length === 0) {
      return (
        <div className="text-center py-12 text-gray-500">
          <div className="text-4xl mb-4">📝</div>
          <div className="text-lg">Aucune tâche pour le moment</div>
          <div className="text-sm">Ajoutez votre première tâche ci-dessus</div>
        </div>
      );
    }

    return (
      <div className="space-y-3">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
            onUpdate={onUpdate}
          />
        ))}
      </div>
    );
  }
);

TodoListWidget.displayName = "TodoListWidget";
