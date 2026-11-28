export type HabitCategory = 
  | 'Fitness' 
  | 'Water' 
  | 'Sleep' 
  | 'Nutrition' 
  | 'Mindfulness' 
  | 'Study' 
  | 'Personal' 
  | 'Other';

export type HabitFrequency = 'daily' | 'weekdays' | 'custom';

export interface Habit {
  id: string;
  title: string;
  description: string;
  category: HabitCategory;
  icon: string; // Lucide icon name representation
  frequency: HabitFrequency;
  reminderTime?: string;
  goalValue: number;
  currentProgress: number;
  unit: string; // e.g., "glasses", "mins", "hours", "times", "pages"
  completedDates: string[]; // ISO date strings 'YYYY-MM-DD'
  streak: number;
  bestStreak: number;
  color: string; // Tailwind color class or hex
  createdAt: string;
}

export interface Goal {
  id: string;
  title: string;
  category: HabitCategory;
  target: number;
  current: number;
  unit: string;
  deadline: string; // 'YYYY-MM-DD'
  completed: boolean;
  createdAt: string;
}

export type MoodType = 'Great' | 'Good' | 'Neutral' | 'Tired' | 'Stressed';

export interface DailyLog {
  date: string; // 'YYYY-MM-DD'
  healthScore: number; // 0 - 100
  waterGlasses: number; // e.g. 6
  sleepHours: number; // e.g. 7.5
  exerciseMinutes: number; // e.g. 35
  mood: MoodType;
  caloriesBurned: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'reminder' | 'milestone' | 'goal' | 'daily';
}

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  age: number;
  dailyWaterGoal: number;
  dailySleepGoal: number;
  dailyStepGoal: number;
  dailyCalorieGoal: number;
  theme: 'light' | 'dark';
  notificationsEnabled: boolean;
}

export type ActivePage = 
  | 'landing' 
  | 'login' 
  | 'register' 
  | 'dashboard' 
  | 'habits' 
  | 'habit-details' 
  | 'progress' 
  | 'goals' 
  | 'statistics' 
  | 'profile';
