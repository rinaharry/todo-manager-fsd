import { memo } from "react";
import { X } from "lucide-react";

interface ErrorMessageProps {
  error: string;
  onDismiss: () => void;
}

export const ErrorMessage = memo<ErrorMessageProps>(({ error, onDismiss }) => (
  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 flex justify-between items-center">
    <span>{error}</span>
    <button onClick={onDismiss} className="text-red-500 hover:text-red-700">
      <X size={16} />
    </button>
  </div>
));

ErrorMessage.displayName = "ErrorMessage";
