import React, { useState, useEffect } from 'react';
import { 
  Habit, 
  Goal, 
  DailyLog, 
  NotificationItem, 
  UserProfile, 
  ActivePage 
} from '../types';
import { 
  initialHabits, 
  initialGoals, 
  initialDailyLogs, 
  initialNotifications, 
  initialProfile 
} from '../data/initialData';
import { Sidebar } from '../components/Sidebar';
import { MobileBottomNav } from '../components/MobileBottomNav';
import { Navbar } from '../components/Navbar';
import { AddHabitModal } from '../components/AddHabitModal';
import { AddGoalModal } from '../components/AddGoalModal';
import { ToastContainer, ToastMessage } from '../components/Toast';

import { LandingPage } from '../pages/LandingPage';
import { LoginPage } from '../pages/LoginPage';
import { RegisterPage } from '../pages/RegisterPage';
import { DashboardPage } from '../pages/DashboardPage';
import { HabitsPage } from '../pages/HabitsPage';
import { HabitDetailsPage } from '../pages/HabitDetailsPage';
import { ProgressPage } from '../pages/ProgressPage';
import { GoalsPage } from '../pages/GoalsPage';
import { StatisticsPage } from '../pages/StatisticsPage';
import { ProfilePage } from '../pages/ProfilePage';
import confetti from 'canvas-confetti';

export function Layout() {
  // LocalStorage persistence state
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('healthhabits_profile');
    return saved ? JSON.parse(saved) : initialProfile;
  });

  const [habits, setHabits] = useState<Habit[]>(() => {
    const saved = localStorage.getItem('healthhabits_habits');
    return saved ? JSON.parse(saved) : initialHabits;
  });

  const [goals, setGoals] = useState<Goal[]>(() => {
    const saved = localStorage.getItem('healthhabits_goals');
    return saved ? JSON.parse(saved) : initialGoals;
  });

  const [dailyLogs, setDailyLogs] = useState<Record<string, DailyLog>>(() => {
    const saved = localStorage.getItem('healthhabits_logs');
    return saved ? JSON.parse(saved) : initialDailyLogs;
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem('healthhabits_notifications');
    return saved ? JSON.parse(saved) : initialNotifications;
  });

  const [currentPage, setCurrentPage] = useState<ActivePage>('dashboard');
  const [selectedHabitForDetails, setSelectedHabitForDetails] = useState<Habit | null>(null);
  
  // Modals & Toasts
  const [isAddHabitOpen, setIsAddHabitOpen] = useState(false);
  const [habitToEdit, setHabitToEdit] = useState<Habit | null>(null);
  const [isAddGoalOpen, setIsAddGoalOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  // Sync theme to DOM
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('healthhabits_theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return profile.theme;
  });

  useEffect(() => {
    localStorage.setItem('healthhabits_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('healthhabits_habits', JSON.stringify(habits));
  }, [habits]);

  useEffect(() => {
    localStorage.setItem('healthhabits_goals', JSON.stringify(goals));
  }, [goals]);

  useEffect(() => {
    localStorage.setItem('healthhabits_logs', JSON.stringify(dailyLogs));
  }, [dailyLogs]);

  useEffect(() => {
    localStorage.setItem('healthhabits_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('healthhabits_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    setProfile(p => ({ ...p, theme: newTheme }));
  };

  const addToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
  };

  const dismissToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const todayStr = new Date().toISOString().split('T')[0];
  const todayLog = dailyLogs[todayStr] || {
    date: todayStr,
    healthScore: 82,
    waterGlasses: 6,
    sleepHours: 7.5,
    exerciseMinutes: 30,
    mood: 'Good',
    caloriesBurned: 420,
  };

  // Habit Actions
  const handleToggleCompleteHabit = (id: string) => {
    setHabits(prev => prev.map(habit => {
      if (habit.id !== id) return habit;
      const isCompleted = habit.completedDates.includes(todayStr);
      let updatedDates = [...habit.completedDates];
      let newStreak = habit.streak;

      if (isCompleted) {
        updatedDates = updatedDates.filter(d => d !== todayStr);
        newStreak = Math.max(0, newStreak - 1);
        addToast(`Marked "${habit.title}" incomplete`, 'info');
      } else {
        updatedDates.push(todayStr);
        newStreak += 1;
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
        addToast(`🎉 Completed "${habit.title}"! Streak +1`, 'success');
      }

      return {
        ...habit,
        completedDates: updatedDates,
        streak: newStreak,
        bestStreak: Math.max(habit.bestStreak, newStreak),
        currentProgress: isCompleted ? 0 : habit.goalValue,
      };
    }));
  };

  const handleIncrementProgress = (id: string) => {
    setHabits(prev => prev.map(habit => {
      if (habit.id !== id) return habit;
      const nextProgress = Math.min(habit.goalValue, habit.currentProgress + 1);
      return { ...habit, currentProgress: nextProgress };
    }));
  };

  const handleDecrementProgress = (id: string) => {
    setHabits(prev => prev.map(habit => {
      if (habit.id !== id) return habit;
      const nextProgress = Math.max(0, habit.currentProgress - 1);
      return { ...habit, currentProgress: nextProgress };
    }));
  };

  const handleSaveHabit = (habitData: Omit<Habit, 'id' | 'createdAt' | 'completedDates' | 'streak' | 'bestStreak'>) => {
    if (habitToEdit) {
      setHabits(prev => prev.map(h => h.id === habitToEdit.id ? { ...h, ...habitData } : h));
      addToast('Habit updated successfully!', 'success');
    } else {
      const newHabit: Habit = {
        ...habitData,
        id: `habit-${Date.now()}`,
        createdAt: todayStr,
        completedDates: [],
        streak: 0,
        bestStreak: 0,
      };
      setHabits(prev => [newHabit, ...prev]);
      addToast('New habit created!', 'success');
    }
    setHabitToEdit(null);
  };

  const handleDeleteHabit = (id: string) => {
    setHabits(prev => prev.filter(h => h.id !== id));
    addToast('Habit deleted', 'info');
  };

  // Goal Actions
  const handleToggleGoalComplete = (id: string) => {
    setGoals(prev => prev.map(goal => {
      if (goal.id !== id) return goal;
      const nextCompleted = !goal.completed;
      if (nextCompleted) {
        confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });
        addToast(`🏆 Goal achieved: "${goal.title}"!`, 'success');
      }
      return { ...goal, completed: nextCompleted, current: nextCompleted ? goal.target : goal.current };
    }));
  };

  const handleSaveGoal = (goalData: Omit<Goal, 'id' | 'createdAt' | 'completed' | 'current'>) => {
    const newGoal: Goal = {
      ...goalData,
      id: `goal-${Date.now()}`,
      current: 0,
      completed: false,
      createdAt: todayStr,
    };
    setGoals(prev => [newGoal, ...prev]);
    addToast('New health goal created!', 'success');
  };

  const handleDeleteGoal = (id: string) => {
    setGoals(prev => prev.filter(g => g.id !== id));
    addToast('Goal deleted', 'info');
  };

  // Notification Actions
  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    addToast('All notifications marked as read', 'info');
  };

  const handleClearNotifications = () => {
    setNotifications([]);
  };

  // If landing or auth pages
  if (currentPage === 'landing') {
    return <LandingPage onNavigate={setCurrentPage} theme={theme} onToggleTheme={toggleTheme} />;
  }
  if (currentPage === 'login') {
    return (
      <LoginPage 
        onNavigate={setCurrentPage} 
        onLoginSuccess={(email) => {
          setProfile(p => ({ ...p, email }));
          addToast(`Welcome back, ${profile.name}!`, 'success');
        }} 
      />
    );
  }
  if (currentPage === 'register') {
    return (
      <RegisterPage 
        onNavigate={setCurrentPage} 
        onRegisterSuccess={(name, email) => {
          setProfile(p => ({ ...p, name, email }));
          addToast(`Account created successfully. Welcome!`, 'success');
        }} 
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex transition-colors">
      {/* Sidebar for Desktop */}
      <Sidebar 
        currentPage={currentPage} 
        onNavigate={setCurrentPage} 
        onLogout={() => setCurrentPage('landing')} 
      />

      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar 
          profile={profile}
          notifications={notifications}
          theme={theme}
          onToggleTheme={toggleTheme}
          onMarkAllNotificationsRead={handleMarkAllRead}
          onClearNotifications={handleClearNotifications}
          onNavigate={setCurrentPage}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <main className="flex-1 p-4 sm:p-8 max-w-7xl mx-auto w-full">
          {currentPage === 'dashboard' && (
            <DashboardPage 
              profile={profile}
              habits={habits}
              goals={goals}
              todayLog={todayLog}
              onToggleCompleteHabit={handleToggleCompleteHabit}
              onIncrementProgress={handleIncrementProgress}
              onDecrementProgress={handleDecrementProgress}
              onEditHabit={(habit) => {
                setHabitToEdit(habit);
                setIsAddHabitOpen(true);
              }}
              onDeleteHabit={handleDeleteHabit}
              onViewHabitDetails={(habit) => {
                setSelectedHabitForDetails(habit);
                setCurrentPage('habit-details');
              }}
              onOpenAddHabit={() => {
                setHabitToEdit(null);
                setIsAddHabitOpen(true);
              }}
              onNavigate={setCurrentPage}
            />
          )}

          {currentPage === 'habits' && (
            <HabitsPage 
              habits={habits}
              onToggleCompleteHabit={handleToggleCompleteHabit}
              onIncrementProgress={handleIncrementProgress}
              onDecrementProgress={handleDecrementProgress}
              onEditHabit={(habit) => {
                setHabitToEdit(habit);
                setIsAddHabitOpen(true);
              }}
              onDeleteHabit={handleDeleteHabit}
              onViewHabitDetails={(habit) => {
                setSelectedHabitForDetails(habit);
                setCurrentPage('habit-details');
              }}
              onOpenAddHabit={() => {
                setHabitToEdit(null);
                setIsAddHabitOpen(true);
              }}
              searchQuery={searchQuery}
            />
          )}

          {currentPage === 'habit-details' && selectedHabitForDetails && (
            <HabitDetailsPage 
              habit={selectedHabitForDetails}
              onBack={() => setCurrentPage('habits')}
              onEdit={(habit) => {
                setHabitToEdit(habit);
                setIsAddHabitOpen(true);
              }}
              onDelete={handleDeleteHabit}
            />
          )}

          {currentPage === 'progress' && (
            <ProgressPage 
              habits={habits}
              dailyLogs={dailyLogs}
            />
          )}

          {currentPage === 'goals' && (
            <GoalsPage 
              goals={goals}
              onToggleGoalComplete={handleToggleGoalComplete}
              onDeleteGoal={handleDeleteGoal}
              onOpenAddGoal={() => setIsAddGoalOpen(true)}
            />
          )}

          {currentPage === 'statistics' && (
            <StatisticsPage 
              habits={habits}
              dailyLogs={dailyLogs}
            />
          )}

          {currentPage === 'profile' && (
            <ProfilePage 
              profile={profile}
              onUpdateProfile={(updated) => setProfile(p => ({ ...p, ...updated }))}
              onLogout={() => setCurrentPage('landing')}
              theme={theme}
              onToggleTheme={toggleTheme}
            />
          )}
        </main>

        <MobileBottomNav currentPage={currentPage} onNavigate={setCurrentPage} />
      </div>

      {/* Modals */}
      <AddHabitModal 
        isOpen={isAddHabitOpen}
        onClose={() => {
          setIsAddHabitOpen(false);
          setHabitToEdit(null);
        }}
        onSave={handleSaveHabit}
        habitToEdit={habitToEdit}
      />

      <AddGoalModal 
        isOpen={isAddGoalOpen}
        onClose={() => setIsAddGoalOpen(false)}
        onSave={handleSaveGoal}
      />

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
