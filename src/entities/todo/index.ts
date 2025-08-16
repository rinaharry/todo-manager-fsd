export { TodoService } from "./api/todo-service";
export { useTodos } from "./model/hooks";
export { TodoStats } from "./ui/todo-stats/todo-stats";
export { TodoItem } from "./ui/todo-item/todo-item";
export type {
  Todo,
  CreateTodoRequest,
  UpdateTodoRequest,
  TodoStats as TodoStatsType,
} from "./model/types";

export { AddTodoForm } from "../../features/todo-create/ui/add-todo-form";

export { ErrorMessage } from "../../shared/ui/error-message/error-message";
export { LoadingSpinner } from "../../shared/ui/loading-spinner/loading-spinner";

export { TodoListWidget } from "../../widgets/todo-list/ui/todo-list-widget";

export { HomePage } from "../../pages/home/ui/home-page";

export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
};

export const truncateText = (text: string, maxLength: number): string => {
  return text.length > maxLength ? `${text.slice(0, maxLength)}...` : text;
};

export const generateId = (): string => {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
};
