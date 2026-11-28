import React from 'react';
import { ActivePage } from '../types';
import { LayoutDashboard, CheckSquare, TrendingUp, Target, User } from 'lucide-react';

interface MobileBottomNavProps {
  currentPage: ActivePage;
  onNavigate: (page: ActivePage) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ currentPage, onNavigate }) => {
  const navItems = [
    { id: 'dashboard' as ActivePage, label: 'Home', icon: LayoutDashboard },
    { id: 'habits' as ActivePage, label: 'Habits', icon: CheckSquare },
    { id: 'progress' as ActivePage, label: 'Progress', icon: TrendingUp },
    { id: 'goals' as ActivePage, label: 'Goals', icon: Target },
    { id: 'profile' as ActivePage, label: 'Profile', icon: User },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-2 px-4 flex items-center justify-around z-40 shadow-lg">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = currentPage === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`flex flex-col items-center gap-1 p-2 rounded-2xl transition-colors ${
              isActive
                ? 'text-emerald-600 dark:text-emerald-400 font-bold'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 font-medium'
            }`}
          >
            <Icon className="w-5 h-5" />
            <span className="text-[10px]">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
};
