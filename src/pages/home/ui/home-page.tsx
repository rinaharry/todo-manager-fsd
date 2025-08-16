import { useCallback } from "react";
import { useTodos } from "../../../entities/todo/model/hooks";
import { TodoStats } from "../../../entities/todo/ui/todo-stats/todo-stats";
import { AddTodoForm } from "../../../features/todo-create/ui/add-todo-form";
import { TodoListWidget } from "../../../widgets/todo-list/ui/todo-list-widget";
import { ErrorMessage } from "../../../shared/ui/error-message/error-message";
import { LoadingSpinner } from "../../../shared/ui/loading-spinner/loading-spinner";

export const HomePage = () => {
  const {
    todos,
    stats,
    loading,
    error,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    clearError,
  } = useTodos();

  const handleAddTodo = useCallback(
    (title: string) => {
      addTodo(title);
    },
    [addTodo]
  );

  const handleToggleTodo = useCallback(
    (id: string) => {
      toggleTodo(id);
    },
    [toggleTodo]
  );

  const handleDeleteTodo = useCallback(
    (id: string) => {
      deleteTodo(id);
    },
    [deleteTodo]
  );

  const handleUpdateTodo = useCallback(
    (id: string, updates: { title: string }) => {
      updateTodo(id, updates);
    },
    [updateTodo]
  );

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Todo Manager
        </h1>

        {error && <ErrorMessage error={error} onDismiss={clearError} />}

        <TodoStats stats={stats} />

        <AddTodoForm onAdd={handleAddTodo} loading={loading} />

        {loading ? (
          <LoadingSpinner />
        ) : (
          <TodoListWidget
            todos={todos}
            onToggle={handleToggleTodo}
            onDelete={handleDeleteTodo}
            onUpdate={handleUpdateTodo}
          />
        )}
      </div>
    </div>
  );
};
