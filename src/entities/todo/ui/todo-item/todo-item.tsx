import { memo, useState, useCallback } from "react";
import { Check, Trash2, Edit3, Save, X } from "lucide-react";
import { Todo } from "../../model/types";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: { title: string }) => void;
}

export const TodoItem = memo<TodoItemProps>(
  ({ todo, onToggle, onDelete, onUpdate }) => {
    const [editing, setEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(todo.title);

    const handleToggle = useCallback(() => {
      onToggle(todo.id);
    }, [todo.id, onToggle]);

    const handleDelete = useCallback(() => {
      onDelete(todo.id);
    }, [todo.id, onDelete]);

    const handleEdit = useCallback(() => {
      setEditing(true);
      setEditTitle(todo.title);
    }, [todo.title]);

    const handleSave = useCallback(() => {
      if (editTitle.trim() && editTitle !== todo.title) {
        onUpdate(todo.id, { title: editTitle.trim() });
      }
      setEditing(false);
    }, [editTitle, todo.id, todo.title, onUpdate]);

    const handleCancel = useCallback(() => {
      setEditTitle(todo.title);
      setEditing(false);
    }, [todo.title]);

    const handleKeyPress = useCallback(
      (e: React.KeyboardEvent) => {
        if (e.key === "Enter") {
          handleSave();
        } else if (e.key === "Escape") {
          handleCancel();
        }
      },
      [handleSave, handleCancel]
    );

    return (
      <div
        className={`p-4 border rounded-lg transition-all ${
          todo.completed
            ? "bg-green-50 border-green-200 opacity-75"
            : "bg-white border-gray-200 hover:shadow-md"
        }`}
      >
        <div className="flex items-center gap-3">
          <button
            onClick={handleToggle}
            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
              todo.completed
                ? "bg-green-500 border-green-500 text-white"
                : "border-gray-300 hover:border-green-500"
            }`}
          >
            {todo.completed && <Check size={14} />}
          </button>

          {editing ? (
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onKeyDown={handleKeyPress}
              className="flex-1 px-2 py-1 border border-blue-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
              autoFocus
            />
          ) : (
            <span
              className={`flex-1 ${
                todo.completed ? "line-through text-gray-500" : ""
              }`}
            >
              {todo.title}
            </span>
          )}

          <div className="flex gap-2">
            {editing ? (
              <>
                <button
                  onClick={handleSave}
                  className="p-1 text-green-600 hover:bg-green-100 rounded"
                >
                  <Save size={16} />
                </button>
                <button
                  onClick={handleCancel}
                  className="p-1 text-gray-600 hover:bg-gray-100 rounded"
                >
                  <X size={16} />
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={handleEdit}
                  className="p-1 text-blue-600 hover:bg-blue-100 rounded"
                >
                  <Edit3 size={16} />
                </button>
                <button
                  onClick={handleDelete}
                  className="p-1 text-red-600 hover:bg-red-100 rounded"
                >
                  <Trash2 size={16} />
                </button>
              </>
            )}
          </div>
        </div>

        <div className="text-xs text-gray-400 mt-2">
          Créée le {new Date(todo.createdAt).toLocaleDateString("fr-FR")}
        </div>
      </div>
    );
  }
);

TodoItem.displayName = "TodoItem";
