import React from 'react';
import { Habit } from '../types';
import { 
  Droplets, 
  Footprints, 
  Moon, 
  Apple, 
  Smile, 
  BookOpen, 
  Flame, 
  Check, 
  Plus, 
  Minus, 
  MoreVertical,
  Activity,
  Award
} from 'lucide-react';

interface HabitCardProps {
  habit: Habit;
  isCompletedToday: boolean;
  onToggleComplete: (id: string) => void;
  onIncrementProgress: (id: string) => void;
  onDecrementProgress: (id: string) => void;
  onEdit: (habit: Habit) => void;
  onDelete: (id: string) => void;
  onViewDetails: (habit: Habit) => void;
}

export const HabitCard: React.FC<HabitCardProps> = ({
  habit,
  isCompletedToday,
  onToggleComplete,
  onIncrementProgress,
  onDecrementProgress,
  onEdit,
  onDelete,
  onViewDetails,
}) => {
  const getHabitIcon = (iconName: string) => {
    switch (iconName) {
      case 'Droplets': return <Droplets className="w-5 h-5 text-cyan-500" />;
      case 'Footprints': return <Footprints className="w-5 h-5 text-emerald-500" />;
      case 'Moon': return <Moon className="w-5 h-5 text-indigo-500" />;
      case 'Apple': return <Apple className="w-5 h-5 text-amber-500" />;
      case 'Smile': return <Smile className="w-5 h-5 text-rose-500" />;
      case 'BookOpen': return <BookOpen className="w-5 h-5 text-purple-500" />;
      default: return <Activity className="w-5 h-5 text-teal-500" />;
    }
  };

  const progressPercent = Math.min(100, Math.round((habit.currentProgress / habit.goalValue) * 100));

  return (
    <div className={`bg-white dark:bg-slate-900 border ${
      isCompletedToday 
        ? 'border-emerald-200 dark:border-emerald-900 shadow-sm' 
        : 'border-slate-100 dark:border-slate-800 shadow-sm'
    } rounded-3xl p-5 hover:shadow-md transition-all duration-300 flex flex-col justify-between group relative overflow-hidden`}>
      
      {/* Top Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 shrink-0">
            {getHabitIcon(habit.icon)}
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              {habit.category}
            </span>
            <h4 
              onClick={() => onViewDetails(habit)}
              className="text-base font-bold text-slate-800 dark:text-slate-100 hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer transition-colors line-clamp-1"
            >
              {habit.title}
            </h4>
          </div>
        </div>

        {/* Circular Checkbox / Completion Button */}
        <button
          onClick={() => onToggleComplete(habit.id)}
          className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 shrink-0 ${
            isCompletedToday
              ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/30 scale-105'
              : 'border-2 border-slate-300 dark:border-slate-700 hover:border-emerald-500 text-transparent hover:text-emerald-500'
          }`}
          aria-label={isCompletedToday ? "Mark incomplete" : "Mark complete"}
          title={isCompletedToday ? "Mark incomplete" : "Mark complete"}
        >
          <Check className={`w-5 h-5 transition-transform ${isCompletedToday ? 'scale-100' : 'scale-0'}`} />
        </button>
      </div>

      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mb-4">
        {habit.description}
      </p>

      {/* Progress Bar & Quick Adjust */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="text-slate-600 dark:text-slate-300">
            Progress: {habit.currentProgress} / {habit.goalValue} {habit.unit}
          </span>
          <span className="text-emerald-600 dark:text-emerald-400 font-bold">
            {progressPercent}%
          </span>
        </div>

        <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
          <div 
            className={`h-full transition-all duration-500 ${isCompletedToday ? 'bg-emerald-500' : 'bg-gradient-to-r from-teal-500 to-emerald-500'}`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Footer Info: Streak & Quick controls */}
      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
        <div className="flex items-center gap-1.5 text-amber-500 font-bold">
          <Flame className="w-4 h-4 fill-amber-500 animate-pulse" />
          <span>{habit.streak} day streak</span>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => onDecrementProgress(habit.id)}
            className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            title="Decrease progress"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onIncrementProgress(habit.id)}
            className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            title="Increase progress"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>

          <div className="relative group/menu ml-1">
            <button className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
              <MoreVertical className="w-4 h-4" />
            </button>
            <div className="absolute right-0 bottom-full mb-1 w-32 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-xl py-1 hidden group-hover/menu:block z-20">
              <button
                onClick={() => onViewDetails(habit)}
                className="w-full text-left px-3 py-1.5 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700"
              >
                View Details
              </button>
              <button
                onClick={() => onEdit(habit)}
                className="w-full text-left px-3 py-1.5 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700"
              >
                Edit Habit
              </button>
              <button
                onClick={() => onDelete(habit.id)}
                className="w-full text-left px-3 py-1.5 text-xs text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/50"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
