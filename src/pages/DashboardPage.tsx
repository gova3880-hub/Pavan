import React from 'react';
import { Habit, Goal, DailyLog, UserProfile, ActivePage } from '../types';
import { HabitCard } from '../components/HabitCard';
import { ProgressRing } from '../components/ProgressRing';
import { 
  Droplets, 
  Moon, 
  Flame, 
  Award, 
  Plus, 
  Smile, 
  TrendingUp,
  Activity,
  Calendar
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

interface DashboardPageProps {
  profile: UserProfile;
  habits: Habit[];
  goals: Goal[];
  todayLog: DailyLog;
  onToggleCompleteHabit: (id: string) => void;
  onIncrementProgress: (id: string) => void;
  onDecrementProgress: (id: string) => void;
  onEditHabit: (habit: Habit) => void;
  onDeleteHabit: (id: string) => void;
  onViewHabitDetails: (habit: Habit) => void;
  onOpenAddHabit: () => void;
  onNavigate: (page: ActivePage) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  profile,
  habits,
  goals,
  todayLog,
  onToggleCompleteHabit,
  onIncrementProgress,
  onDecrementProgress,
  onEditHabit,
  onDeleteHabit,
  onViewHabitDetails,
  onOpenAddHabit,
  onNavigate,
}) => {
  const todayStr = new Date().toISOString().split('T')[0];
  const completedCount = habits.filter(h => h.completedDates.includes(todayStr)).length;
  const completionPercent = habits.length > 0 ? Math.round((completedCount / habits.length) * 100) : 0;
  
  // Max streak across all habits
  const maxStreak = habits.reduce((max, h) => Math.max(max, h.streak), 0);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const formattedDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  // Weekly chart data sample
  const weeklyChartData = [
    { day: 'Mon', completed: 5 },
    { day: 'Tue', completed: 6 },
    { day: 'Wed', completed: 4 },
    { day: 'Thu', completed: 7 },
    { day: 'Fri', completed: 6 },
    { day: 'Sat', completed: 8 },
    { day: 'Sun', completed: completedCount },
  ];

  return (
    <div className="space-y-8 pb-16">
      {/* Greeting Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-emerald-500 via-teal-600 to-cyan-600 text-white rounded-3xl p-6 sm:p-8 shadow-xl">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-emerald-100 text-xs font-bold uppercase tracking-wider">
            <Calendar className="w-4 h-4" /> {formattedDate}
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            {getGreeting()}, {profile.name.split(' ')[0]}! 👋
          </h1>
          <p className="text-emerald-100 text-sm max-w-lg">
            You've completed <span className="font-bold text-white">{completedCount} of {habits.length}</span> habits today. Keep the momentum going!
          </p>
        </div>

        <button
          onClick={onOpenAddHabit}
          className="px-6 py-3.5 rounded-2xl bg-white text-emerald-700 font-extrabold text-sm shadow-lg hover:bg-emerald-50 transition-all flex items-center justify-center gap-2 shrink-0"
        >
          <Plus className="w-5 h-5" /> Add Habit
        </button>
      </div>

      {/* Overview Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Health Score Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Health Score</span>
            <h3 className="text-3xl font-extrabold text-slate-800 dark:text-slate-100 mt-1">
              {todayLog.healthScore}%
            </h3>
            <p className="text-xs text-emerald-600 dark:text-emerald-400 font-bold mt-1">
              Great progress today!
            </p>
          </div>
          <ProgressRing progress={todayLog.healthScore} size={80} strokeWidth={8} />
        </div>

        {/* Streak Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Habit Streak</span>
            <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/50 text-amber-500">
              <Flame className="w-5 h-5 fill-amber-500" />
            </div>
          </div>
          <div>
            <h3 className="text-3xl font-extrabold text-slate-800 dark:text-slate-100">
              {maxStreak} <span className="text-base font-normal text-slate-500">days</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Keep going strong!</p>
          </div>
        </div>

        {/* Water Tracker Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Water Intake</span>
            <div className="p-3 rounded-2xl bg-cyan-50 dark:bg-cyan-950/50 text-cyan-500">
              <Droplets className="w-5 h-5" />
            </div>
          </div>
          <div>
            <h3 className="text-3xl font-extrabold text-slate-800 dark:text-slate-100">
              {todayLog.waterGlasses} <span className="text-base font-normal text-slate-500">/ {profile.dailyWaterGoal} glasses</span>
            </h3>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden mt-2">
              <div 
                className="bg-cyan-500 h-full transition-all duration-500"
                style={{ width: `${Math.min(100, (todayLog.waterGlasses / profile.dailyWaterGoal) * 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Sleep Tracker Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Sleep Tracker</span>
            <div className="p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-500">
              <Moon className="w-5 h-5" />
            </div>
          </div>
          <div>
            <h3 className="text-3xl font-extrabold text-slate-800 dark:text-slate-100">
              {todayLog.sleepHours}h <span className="text-base font-normal text-slate-500">/ {profile.dailySleepGoal}h</span>
            </h3>
            <p className="text-xs text-indigo-600 dark:text-indigo-400 font-bold mt-1">
              Restful & consistent
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Split: Today Habits & Weekly Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Today Habits Section */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-extrabold text-slate-800 dark:text-slate-100">
              Today's Habits ({completedCount}/{habits.length})
            </h3>
            <button
              onClick={() => onNavigate('habits')}
              className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              View All Habits →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {habits.slice(0, 4).map((habit) => {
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
        </div>

        {/* Weekly Completion Chart & Quick Mood */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">Weekly Completion</h3>
              <TrendingUp className="w-4 h-4 text-emerald-500" />
            </div>

            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyChartData}>
                  <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} tickLine={false} />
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
                  <Bar dataKey="completed" fill="#10b981" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Mood Tracker Widget */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">Today's Mood</h3>
              <Smile className="w-5 h-5 text-rose-500" />
            </div>
            <div className="flex items-center justify-between bg-emerald-50 dark:bg-emerald-950/40 p-4 rounded-2xl">
              <div>
                <span className="text-xs text-slate-500 dark:text-slate-400">Current state</span>
                <h4 className="text-base font-extrabold text-emerald-700 dark:text-emerald-300">
                  {todayLog.mood} 😊
                </h4>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-500 dark:text-slate-400">Calories Burned</span>
                <h4 className="text-base font-extrabold text-amber-600 dark:text-amber-400">
                  {todayLog.caloriesBurned} kcal
                </h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
