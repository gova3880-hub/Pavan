import React from 'react';
import { Habit, DailyLog } from '../types';
import { StatCard } from '../components/StatCard';
import { BarChart3, Trophy, Flame, TrendingUp, Activity, CheckCircle2 } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, LineChart, Line } from 'recharts';

interface StatisticsPageProps {
  habits: Habit[];
  dailyLogs: Record<string, DailyLog>;
}

export const StatisticsPage: React.FC<StatisticsPageProps> = ({ habits, dailyLogs }) => {
  const totalCompleted = habits.reduce((sum, h) => sum + h.completedDates.length, 0);
  const maxStreak = habits.reduce((max, h) => Math.max(max, h.streak), 0);
  const bestStreak = habits.reduce((max, h) => Math.max(max, h.bestStreak), 0);

  const logEntries = Object.values(dailyLogs).sort((a, b) => a.date.localeCompare(b.date));
  const calorieChartData = logEntries.map((log) => ({
    date: log.date.slice(5),
    calories: log.caloriesBurned,
    exercise: log.exerciseMinutes,
  }));

  return (
    <div className="space-y-8 pb-16">
      <div>
        <h1 className="text-2xl font-black text-slate-800 dark:text-slate-100 tracking-tight">
          Health Statistics
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Detailed breakdown of your completed habits, calorie burn, and workout consistency.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Completed"
          value={totalCompleted}
          subtitle="Lifetime habit logs"
          icon={CheckCircle2}
          iconBgColor="bg-emerald-50 dark:bg-emerald-950"
          iconColor="text-emerald-500"
        />
        <StatCard
          title="Current Streak"
          value={`${maxStreak} days`}
          subtitle="Active streak"
          icon={Flame}
          iconBgColor="bg-amber-50 dark:bg-amber-950"
          iconColor="text-amber-500"
        />
        <StatCard
          title="Best Streak"
          value={`${bestStreak} days`}
          subtitle="Personal record"
          icon={Trophy}
          iconBgColor="bg-indigo-50 dark:bg-indigo-950"
          iconColor="text-indigo-500"
        />
        <StatCard
          title="Completion Rate"
          value="91%"
          subtitle="Consistent performance"
          icon={BarChart3}
          iconBgColor="bg-cyan-50 dark:bg-cyan-950"
          iconColor="text-cyan-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Calorie Burn Bar Chart */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-slate-800 dark:text-slate-100">
              Calorie Burned (kcal)
            </h3>
            <Activity className="w-5 h-5 text-emerald-500" />
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={calorieChartData}>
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
                <Bar dataKey="calories" fill="#f59e0b" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Exercise Minutes Line Chart */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-slate-800 dark:text-slate-100">
              Exercise Duration (Minutes)
            </h3>
            <TrendingUp className="w-5 h-5 text-teal-500" />
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={calorieChartData}>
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
                <Line type="monotone" dataKey="exercise" stroke="#06b6d4" strokeWidth={3} dot={{ fill: '#06b6d4', r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
