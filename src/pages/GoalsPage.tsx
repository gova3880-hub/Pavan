import React, { useState } from 'react';
import { Goal } from '../types';
import { GoalCard } from '../components/GoalCard';
import { Plus, Target } from 'lucide-react';

interface GoalsPageProps {
  goals: Goal[];
  onToggleGoalComplete: (id: string) => void;
  onDeleteGoal: (id: string) => void;
  onOpenAddGoal: () => void;
}

export const GoalsPage: React.FC<GoalsPageProps> = ({
  goals,
  onToggleGoalComplete,
  onDeleteGoal,
  onOpenAddGoal,
}) => {
  return (
    <div className="space-y-6 pb-16">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-800 dark:text-slate-100 tracking-tight">
            Health Goals
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Set ambitious long-term health and fitness targets and track your progress.
          </p>
        </div>

        <button
          onClick={onOpenAddGoal}
          className="px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-extrabold text-sm shadow-lg shadow-emerald-500/25 hover:opacity-95 transition-opacity flex items-center justify-center gap-2"
        >
          <Plus className="w-5 h-5" /> Create Goal
        </button>
      </div>

      {goals.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-12 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-500 flex items-center justify-center mx-auto">
            <Target className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
            Set your first goal
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
            Create a health or fitness target to keep yourself motivated and focused.
          </p>
          <button
            onClick={onOpenAddGoal}
            className="px-6 py-2.5 rounded-2xl bg-emerald-500 text-white font-bold text-xs shadow-md"
          >
            Create Goal
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {goals.map((goal) => (
            <GoalCard
              key={goal.id}
              goal={goal}
              onToggleComplete={onToggleGoalComplete}
              onDelete={onDeleteGoal}
            />
          ))}
        </div>
      )}
    </div>
  );
};
