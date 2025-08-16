import { memo, useState, useCallback } from "react";
import { Plus } from "lucide-react";

interface AddTodoFormProps {
  onAdd: (title: string) => void;
  loading?: boolean;
}

export const AddTodoForm = memo<AddTodoFormProps>(({ onAdd, loading }) => {
  const [title, setTitle] = useState("");

  const handleSubmit = useCallback(() => {
    if (title.trim()) {
      onAdd(title);
      setTitle("");
    }
  }, [title, onAdd]);

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setTitle(e.target.value);
    },
    []
  );

  const handleKeyPress = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter") {
        handleSubmit();
      }
    },
    [handleSubmit]
  );

  return (
    <div className="mb-6">
      <div className="flex gap-2">
        <input
          type="text"
          value={title}
          onChange={handleInputChange}
          onKeyDown={handleKeyPress}
          placeholder="Ajouter une nouvelle tâche..."
          className="flex-1 input-field"
          disabled={loading}
        />
        <button
          onClick={handleSubmit}
          disabled={!title.trim() || loading}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={16} />
          Ajouter
        </button>
      </div>
    </div>
  );
});

AddTodoForm.displayName = "AddTodoForm";
