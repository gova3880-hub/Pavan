import React from 'react';
import { ActivePage } from '../types';
import { Logo } from '../components/Logo';
import { 
  CheckCircle2, 
  TrendingUp, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight, 
  Heart, 
  Droplets, 
  Footprints, 
  Moon, 
  Star 
} from 'lucide-react';

interface LandingPageProps {
  onNavigate: (page: ActivePage) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate, theme, onToggleTheme }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50/70 via-teal-50/40 to-cyan-50/50 dark:from-slate-950 dark:via-slate-900 dark:to-emerald-950 text-slate-800 dark:text-slate-100 flex flex-col transition-colors">
      
      {/* Top Header */}
      <header className="px-6 lg:px-16 py-5 flex items-center justify-between border-b border-emerald-100/50 dark:border-slate-800/80 backdrop-blur-md sticky top-0 z-40 bg-white/70 dark:bg-slate-900/70">
        <Logo size="md" onClick={() => onNavigate('landing')} />

        <div className="flex items-center gap-4">
          <button
            onClick={onToggleTheme}
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold"
          >
            {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
          </button>
          <button
            onClick={() => onNavigate('login')}
            className="px-5 py-2.5 rounded-2xl font-bold text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            Sign In
          </button>
          <button
            onClick={() => onNavigate('register')}
            className="px-6 py-2.5 rounded-2xl font-bold text-sm bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/25 hover:opacity-95 transition-opacity"
          >
            Get Started
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="px-6 lg:px-16 py-16 md:py-24 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 text-xs font-bold tracking-wide">
            <Sparkles className="w-4 h-4" /> Small Habits. Big Changes.
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
            Build Better Habits. <br />
            <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-rose-500 bg-clip-text text-transparent">
              Live Healthier.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            HealthHabits helps you build healthy routines, track your progress, stay hydrated, monitor sleep, and maintain consistent streaks every day.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
            <button
              onClick={() => onNavigate('register')}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-extrabold text-base shadow-xl shadow-emerald-500/30 hover:scale-105 transition-all flex items-center justify-center gap-2"
            >
              Start Tracking Free <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => onNavigate('dashboard')}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-extrabold text-base hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm"
            >
              View Dashboard Demo
            </button>
          </div>

          <div className="flex items-center justify-center lg:justify-start gap-8 pt-6 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Free Demo Data
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Streak Tracking
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Dark Mode
            </div>
          </div>
        </div>

        {/* Hero Mockup Preview Card */}
        <div className="relative">
          <div className="absolute -inset-2 bg-gradient-to-r from-emerald-500 to-rose-500 rounded-3xl opacity-20 blur-xl animate-pulse"></div>
          <div className="relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500 text-white flex items-center justify-center font-bold">
                  88%
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-100">Daily Health Score</h4>
                  <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">Great progress today!</span>
                </div>
              </div>
              <span className="px-3 py-1 bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 rounded-full text-xs font-bold">
                🔥 7 day streak
              </span>
            </div>

            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-500">
                    <Droplets className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm">Drink Water</h5>
                    <span className="text-xs text-slate-500">6 / 8 glasses</span>
                  </div>
                </div>
                <div className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold">✓</div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-500">
                    <Footprints className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm">Morning Walk</h5>
                    <span className="text-xs text-slate-500">30 / 30 mins</span>
                  </div>
                </div>
                <div className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold">✓</div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-500">
                    <Moon className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm">Sleep 8 Hours</h5>
                    <span className="text-xs text-slate-500">7.5 / 8.0 hours</span>
                  </div>
                </div>
                <div className="w-6 h-6 rounded-full border-2 border-slate-300"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="px-6 lg:px-16 py-20 bg-white/60 dark:bg-slate-900/60 border-y border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="text-3xl font-black tracking-tight">Everything you need to thrive</h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm">
              Designed with simplicity and habit science to help you stay motivated every single day.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-emerald-50/50 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/50 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center font-bold">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">Streak & Consistency</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Build unbroken habit chains and visual celebration milestones to make consistency effortless.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-cyan-50/50 dark:bg-cyan-950/30 border border-cyan-100 dark:border-cyan-900/50 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500 text-white flex items-center justify-center font-bold">
                <Droplets className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">Comprehensive Metrics</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Track water intake, sleep cycles, workouts, nutrition, and daily moods in one unified dashboard.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-rose-50/50 dark:bg-rose-950/30 border border-rose-100 dark:border-rose-900/50 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-500 text-white flex items-center justify-center font-bold">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">Goal Achievement</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Set milestone health goals with progress bars and receive reminders to keep you on track.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-6 lg:px-16 py-20 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="text-3xl font-black tracking-tight">Loved by healthy achievers</h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm">
            See how HealthHabits has transformed daily routines around the world.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed italic">
              "HealthHabits made staying hydrated and maintaining my morning walk routine so simple. The streak tracker keeps me accountable every single day!"
            </p>
            <div className="flex items-center gap-3 pt-2">
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80"
                alt="Sarah Jenkins"
                className="w-10 h-10 rounded-2xl object-cover"
              />
              <div>
                <h4 className="font-bold text-sm">Sarah Jenkins</h4>
                <span className="text-xs text-slate-500">Product Designer, 21-day streak</span>
              </div>
            </div>
          </div>

          <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed italic">
              "The clean interface and water/sleep tracker are absolute game changers. I love the dark mode and how fast everything loads."
            </p>
            <div className="flex items-center gap-3 pt-2">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80"
                alt="David Chen"
                className="w-10 h-10 rounded-2xl object-cover"
              />
              <div>
                <h4 className="font-bold text-sm">David Chen</h4>
                <span className="text-xs text-slate-500">Software Engineer, 45-day streak</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto px-6 lg:px-16 py-10 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <Logo size="sm" onClick={() => onNavigate('landing')} />
          <p>© {new Date().getFullYear()} HealthHabits. All rights reserved. Built for healthy living.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-emerald-500 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-emerald-500 cursor-pointer">Terms of Service</span>
            <span className="hover:text-emerald-500 cursor-pointer">Support</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
