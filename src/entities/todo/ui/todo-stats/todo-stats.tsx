import { memo } from "react";
import { TodoStats as StatsType } from "../../model/types";

interface TodoStatsProps {
  stats: StatsType;
}

export const TodoStats = memo<TodoStatsProps>(({ stats }) => (
  <div className="bg-gray-50 p-4 rounded-lg mb-6">
    <h2 className="text-lg font-semibold mb-3 text-gray-700">Statistiques</h2>
    <div className="grid grid-cols-3 gap-4 text-center">
      <div className="bg-blue-100 p-3 rounded">
        <div className="text-2xl font-bold text-blue-600">{stats.total}</div>
        <div className="text-sm text-blue-500">Total</div>
      </div>
      <div className="bg-green-100 p-3 rounded">
        <div className="text-2xl font-bold text-green-600">
          {stats.completed}
        </div>
        <div className="text-sm text-green-500">Terminées</div>
      </div>
      <div className="bg-orange-100 p-3 rounded">
        <div className="text-2xl font-bold text-orange-600">
          {stats.pending}
        </div>
        <div className="text-sm text-orange-500">En cours</div>
      </div>
    </div>
  </div>
));

TodoStats.displayName = "TodoStats";
