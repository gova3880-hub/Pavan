import React, { useState, useRef, useEffect } from 'react';
import { UserProfile, NotificationItem, ActivePage } from '../types';
import { ThemeToggle } from './ThemeToggle';
import { NotificationPanel } from './NotificationPanel';
import { Logo } from './Logo';
import { Bell, Search } from 'lucide-react';

interface NavbarProps {
  profile: UserProfile;
  notifications: NotificationItem[];
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onMarkAllNotificationsRead: () => void;
  onClearNotifications: () => void;
  onNavigate: (page: ActivePage) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  profile,
  notifications,
  theme,
  onToggleTheme,
  onMarkAllNotificationsRead,
  onClearNotifications,
  onNavigate,
  searchQuery,
  onSearchChange,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 px-6 py-4 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-4 md:hidden">
        <Logo size="sm" showText={false} onClick={() => onNavigate('dashboard')} />
      </div>

      {/* Search Bar */}
      <div className="hidden sm:flex items-center gap-3 px-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl w-72">
        <Search className="w-4 h-4 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search habits or goals..."
          className="bg-transparent border-none focus:outline-none text-xs text-slate-800 dark:text-slate-100 w-full"
        />
      </div>

      <div className="flex items-center gap-4 ml-auto">
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />

        {/* Notifications Bell */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors relative"
            aria-label="Open notifications"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-rose-500 rounded-full ring-2 ring-white dark:ring-slate-900 animate-pulse" />
            )}
          </button>

          <NotificationPanel
            isOpen={showNotifications}
            onClose={() => setShowNotifications(false)}
            notifications={notifications}
            onMarkAllAsRead={onMarkAllNotificationsRead}
            onClearAll={onClearNotifications}
          />
        </div>

        {/* User Profile Avatar */}
        <div 
          onClick={() => onNavigate('profile')}
          className="flex items-center gap-3 pl-2 cursor-pointer group"
        >
          <img
            src={profile.avatar}
            alt={profile.name}
            className="w-10 h-10 rounded-2xl object-cover ring-2 ring-emerald-500/30 group-hover:ring-emerald-500 transition-all"
          />
          <div className="hidden lg:block text-left">
            <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100 leading-tight">
              {profile.name}
            </h4>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Health Tracker
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
