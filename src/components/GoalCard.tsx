import React from 'react';
import { Goal } from '../types';
import { Target, CheckCircle2, Clock, Trash2 } from 'lucide-react';

interface GoalCardProps {
  goal: Goal;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
}

export const GoalCard: React.FC<GoalCardProps> = ({ goal, onToggleComplete, onDelete }) => {
  const percent = Math.min(100, Math.round((goal.current / goal.target) * 100));

  return (
    <div className={`bg-white dark:bg-slate-900 border ${
      goal.completed ? 'border-emerald-200 dark:border-emerald-900' : 'border-slate-100 dark:border-slate-800'
    } rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between`}>
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400">
            {goal.category}
          </span>
          <button
            onClick={() => onDelete(goal.id)}
            className="text-slate-400 hover:text-rose-500 transition-colors p-1"
            title="Delete goal"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        <h4 className="text-base font-bold text-slate-800 dark:text-slate-100 mb-2">
          {goal.title}
        </h4>

        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-4">
          <Clock className="w-3.5 h-3.5" />
          <span>Deadline: {goal.deadline}</span>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="text-slate-600 dark:text-slate-300">
            {goal.current} / {goal.target} {goal.unit}
          </span>
          <span className="text-emerald-600 dark:text-emerald-400 font-bold">
            {percent}%
          </span>
        </div>

        <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ${
              goal.completed ? 'bg-emerald-500' : 'bg-gradient-to-r from-teal-500 to-emerald-500'
            }`}
            style={{ width: `${percent}%` }}
          />
        </div>

        <div className="pt-2 flex items-center justify-between border-t border-slate-100 dark:border-slate-800">
          <button
            onClick={() => onToggleComplete(goal.id)}
            className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl transition-colors ${
              goal.completed
                ? 'bg-emerald-500 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-emerald-50 hover:text-emerald-600'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {goal.completed ? 'Completed' : 'Mark Complete'}
          </button>
        </div>
      </div>
    </div>
  );
};
