import React, { useState } from 'react';
import { Habit, HabitCategory } from '../types';
import { HabitCard } from '../components/HabitCard';
import { Plus, Search, Filter } from 'lucide-react';

interface HabitsPageProps {
  habits: Habit[];
  onToggleCompleteHabit: (id: string) => void;
  onIncrementProgress: (id: string) => void;
  onDecrementProgress: (id: string) => void;
  onEditHabit: (habit: Habit) => void;
  onDeleteHabit: (id: string) => void;
  onViewHabitDetails: (habit: Habit) => void;
  onOpenAddHabit: () => void;
  searchQuery: string;
}

const CATEGORIES: ('All' | HabitCategory)[] = [
  'All',
  'Fitness',
  'Water',
  'Sleep',
  'Nutrition',
  'Mindfulness',
  'Study',
  'Personal',
  'Other',
];

export const HabitsPage: React.FC<HabitsPageProps> = ({
  habits,
  onToggleCompleteHabit,
  onIncrementProgress,
  onDecrementProgress,
  onEditHabit,
  onDeleteHabit,
  onViewHabitDetails,
  onOpenAddHabit,
  searchQuery,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | HabitCategory>('All');
  const todayStr = new Date().toISOString().split('T')[0];

  const filteredHabits = habits.filter((habit) => {
    const matchesCategory = selectedCategory === 'All' || habit.category === selectedCategory;
    const matchesSearch = habit.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          habit.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-800 dark:text-slate-100 tracking-tight">
            Habit Tracker
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Manage your daily routines and build unbroken streaks.
          </p>
        </div>

        <button
          onClick={onOpenAddHabit}
          className="px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-extrabold text-sm shadow-lg shadow-emerald-500/25 hover:opacity-95 transition-opacity flex items-center justify-center gap-2"
        >
          <Plus className="w-5 h-5" /> Add New Habit
        </button>
      </div>

      {/* Categories Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? 'bg-slate-900 dark:bg-emerald-500 text-white shadow-md'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Habits Grid */}
      {filteredHabits.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-12 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-500 flex items-center justify-center mx-auto">
            <Filter className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
            No habits found
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
            Start your first habit by creating a small routine and begin building your streak.
          </p>
          <button
            onClick={onOpenAddHabit}
            className="px-6 py-2.5 rounded-2xl bg-emerald-500 text-white font-bold text-xs shadow-md"
          >
            Create Habit
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredHabits.map((habit) => {
            const isCompletedToday = habit.completedDates.includes(todayStr);
            return (
              <HabitCard
                key={habit.id}
                habit={habit}
                isCompletedToday={isCompletedToday}
                onToggleComplete={onToggleCompleteHabit}
                onIncrementProgress={onIncrementProgress}
                onDecrementProgress={onDecrementProgress}
                onEdit={onEditHabit}
                onDelete={onDeleteHabit}
                onViewDetails={onViewHabitDetails}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};
