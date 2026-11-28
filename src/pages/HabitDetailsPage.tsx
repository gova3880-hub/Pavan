import React from 'react';
import { Habit } from '../types';
import { 
  ArrowLeft, 
  Flame, 
  Award, 
  Calendar, 
  CheckCircle2, 
  Edit3, 
  Trash2,
  Droplets,
  Footprints,
  Moon,
  Apple,
  Smile,
  BookOpen,
  Activity
} from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from 'recharts';

interface HabitDetailsPageProps {
  habit: Habit;
  onBack: () => void;
  onEdit: (habit: Habit) => void;
  onDelete: (id: string) => void;
}

export const HabitDetailsPage: React.FC<HabitDetailsPageProps> = ({
  habit,
  onBack,
  onEdit,
  onDelete,
}) => {
  const getHabitIcon = (iconName: string) => {
    switch (iconName) {
      case 'Droplets': return <Droplets className="w-8 h-8 text-cyan-500" />;
      case 'Footprints': return <Footprints className="w-8 h-8 text-emerald-500" />;
      case 'Moon': return <Moon className="w-8 h-8 text-indigo-500" />;
      case 'Apple': return <Apple className="w-8 h-8 text-amber-500" />;
      case 'Smile': return <Smile className="w-8 h-8 text-rose-500" />;
      case 'BookOpen': return <BookOpen className="w-8 h-8 text-purple-500" />;
      default: return <Activity className="w-8 h-8 text-teal-500" />;
    }
  };

  // Mock history chart data for this habit over past 7 days
  const historyData = [
    { date: '6 days ago', progress: habit.goalValue },
    { date: '5 days ago', progress: habit.goalValue },
    { date: '4 days ago', progress: habit.goalValue * 0.8 },
    { date: '3 days ago', progress: habit.goalValue },
    { date: '2 days ago', progress: habit.goalValue },
    { date: 'Yesterday', progress: habit.goalValue },
    { date: 'Today', progress: habit.currentProgress },
  ];

  return (
    <div className="space-y-6 pb-16">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-emerald-600 transition-colors bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-2.5 rounded-2xl"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Habits
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onEdit(habit)}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 font-bold text-xs hover:bg-emerald-100 transition-colors"
          >
            <Edit3 className="w-4 h-4" /> Edit
          </button>
          <button
            onClick={() => {
              if (confirm('Are you sure you want to delete this habit?')) {
                onDelete(habit.id);
                onBack();
              }
            }}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-rose-50 dark:bg-rose-950 text-rose-600 dark:text-rose-400 font-bold text-xs hover:bg-rose-100 transition-colors"
          >
            <Trash2 className="w-4 h-4" /> Delete
          </button>
        </div>
      </div>

      {/* Habit Header Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="p-4 rounded-3xl bg-slate-100 dark:bg-slate-800 shrink-0">
            {getHabitIcon(habit.icon)}
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              {habit.category}
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-800 dark:text-slate-100 mt-1">
              {habit.title}
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-xl">
              {habit.description}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6 bg-slate-50 dark:bg-slate-800/60 p-5 rounded-3xl shrink-0">
          <div className="text-center">
            <div className="flex items-center justify-center text-amber-500 mb-1">
              <Flame className="w-5 h-5 fill-amber-500" />
            </div>
            <span className="text-2xl font-extrabold text-slate-800 dark:text-slate-100">{habit.streak}</span>
            <p className="text-[10px] text-slate-400 font-bold uppercase">Current Streak</p>
          </div>
          <div className="w-px h-10 bg-slate-200 dark:bg-slate-700"></div>
          <div className="text-center">
            <div className="flex items-center justify-center text-emerald-500 mb-1">
              <Award className="w-5 h-5" />
            </div>
            <span className="text-2xl font-extrabold text-slate-800 dark:text-slate-100">{habit.bestStreak}</span>
            <p className="text-[10px] text-slate-400 font-bold uppercase">Best Streak</p>
          </div>
        </div>
      </div>

      {/* History & Analytics Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-800 dark:text-slate-100">7-Day Progress History</h3>
            <span className="text-xs text-slate-400">Target: {habit.goalValue} {habit.unit}</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={historyData}>
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    border: 'none',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="progress" 
                  stroke="#10b981" 
                  strokeWidth={3} 
                  dot={{ fill: '#10b981', r: 5 }} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Habit Quick Info */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
          <h3 className="font-bold text-slate-800 dark:text-slate-100">Habit Settings</h3>
          
          <div className="space-y-3 text-xs divide-y divide-slate-100 dark:divide-slate-800">
            <div className="flex items-center justify-between pt-2">
              <span className="text-slate-500">Frequency</span>
              <span className="font-bold text-slate-800 dark:text-slate-200 capitalize">{habit.frequency}</span>
            </div>
            <div className="flex items-center justify-between pt-2">
              <span className="text-slate-500">Reminder Time</span>
              <span className="font-bold text-slate-800 dark:text-slate-200">{habit.reminderTime || 'None'}</span>
            </div>
            <div className="flex items-center justify-between pt-2">
              <span className="text-slate-500">Daily Target</span>
              <span className="font-bold text-slate-800 dark:text-slate-200">{habit.goalValue} {habit.unit}</span>
            </div>
            <div className="flex items-center justify-between pt-2">
              <span className="text-slate-500">Created On</span>
              <span className="font-bold text-slate-800 dark:text-slate-200">{habit.createdAt}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
