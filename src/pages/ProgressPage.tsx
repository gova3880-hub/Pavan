import React from 'react';
import { Habit, DailyLog } from '../types';
import { StatCard } from '../components/StatCard';
import { TrendingUp, CheckCircle2, Flame, Award, Calendar } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, AreaChart, Area } from 'recharts';

interface ProgressPageProps {
  habits: Habit[];
  dailyLogs: Record<string, DailyLog>;
}

export const ProgressPage: React.FC<ProgressPageProps> = ({ habits, dailyLogs }) => {
  const totalHabits = habits.length;
  const maxStreak = habits.reduce((max, h) => Math.max(max, h.streak), 0);
  const bestStreak = habits.reduce((max, h) => Math.max(max, h.bestStreak), 0);

  const logEntries = Object.values(dailyLogs).sort((a, b) => a.date.localeCompare(b.date));

  const progressChartData = logEntries.map((log) => ({
    date: log.date.slice(5), // MM-DD
    healthScore: log.healthScore,
    water: log.waterGlasses,
    sleep: log.sleepHours,
  }));

  return (
    <div className="space-y-8 pb-16">
      <div>
        <h1 className="text-2xl font-black text-slate-800 dark:text-slate-100 tracking-tight">
          Progress & Analytics
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Review your health scores, habit completion trends, and streak milestones.
        </p>
      </div>

      {/* Top Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Active Habits"
          value={totalHabits}
          subtitle="Monitored daily"
          icon={Calendar}
          iconBgColor="bg-emerald-50 dark:bg-emerald-950"
          iconColor="text-emerald-500"
        />
        <StatCard
          title="Current Streak"
          value={`${maxStreak} days`}
          subtitle="Keep going strong!"
          icon={Flame}
          iconBgColor="bg-amber-50 dark:bg-amber-950"
          iconColor="text-amber-500"
        />
        <StatCard
          title="Longest Streak"
          value={`${bestStreak} days`}
          subtitle="Personal record"
          icon={Award}
          iconBgColor="bg-indigo-50 dark:bg-indigo-950"
          iconColor="text-indigo-500"
        />
        <StatCard
          title="Avg Health Score"
          value="82%"
          subtitle="Past 7 days"
          icon={TrendingUp}
          iconBgColor="bg-cyan-50 dark:bg-cyan-950"
          iconColor="text-cyan-500"
        />
      </div>

      {/* Health Score Trend Chart */}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-extrabold text-slate-800 dark:text-slate-100">
              Health Score Trend
            </h3>
            <p className="text-xs text-slate-500">Daily health score performance over the last week</p>
          </div>
          <span className="px-3 py-1 bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 rounded-full text-xs font-bold">
            +4.2% this week
          </span>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={progressChartData}>
              <defs>
                <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} domain={[50, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  border: 'none',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '12px',
                }}
              />
              <Area 
                type="monotone" 
                dataKey="healthScore" 
                stroke="#10b981" 
                strokeWidth={3} 
                fillOpacity={1} 
                fill="url(#colorScore)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Habit Consistency Table / Breakdown */}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
        <h3 className="text-base font-extrabold text-slate-800 dark:text-slate-100">
          Habit Consistency Breakdown
        </h3>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {habits.map((habit) => {
            const consistencyRate = Math.min(100, Math.round((habit.streak / 7) * 100));
            return (
              <div key={habit.id} className="py-4 flex items-center justify-between gap-4">
                <div>
                  <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">{habit.title}</h4>
                  <span className="text-xs text-slate-400">{habit.category} • Streak: {habit.streak} days</span>
                </div>
                <div className="flex items-center gap-4 w-1/3">
                  <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                    <div 
                      className="bg-emerald-500 h-full rounded-full" 
                      style={{ width: `${consistencyRate}%` }}
                    />
                  </div>
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300 w-10 text-right">
                    {consistencyRate}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
