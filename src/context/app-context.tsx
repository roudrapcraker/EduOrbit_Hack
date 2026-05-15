
"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useUser, useAuth } from '@/firebase';
import { signOut } from 'firebase/auth';

type Language = 'en' | 'bn';
type Theme = 'light' | 'dark';
type Role = 'student' | 'teacher' | 'admin';

export interface ExamSelection {
  category: 'Academic' | 'Admission' | 'Gov Jobs' | 'Skills';
  medium?: string;
  class?: string;
  group?: string;
  subject?: string;
  topics: string[];
}

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: Theme;
  toggleTheme: () => void;
  role: Role;
  setRole: (role: Role) => void;
  isLoggedIn: boolean;
  user: any;
  login: (role: Role) => void; // Legacy for simulation
  logout: () => void;
  examSelection: ExamSelection | null;
  setExamSelection: (selection: ExamSelection | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.Node }) {
  const { user, isLoading } = useUser();
  const auth = useAuth();
  const [language, setLanguage] = useState<Language>('en');
  const [theme, setTheme] = useState<Theme>('light');
  const [role, setRole] = useState<Role>('student');
  const [examSelection, setExamSelection] = useState<ExamSelection | null>(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as Theme;
    const savedLang = localStorage.getItem('language') as Language;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    }
    if (savedLang) setLanguage(savedLang);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
  };

  const login = (selectedRole: Role) => {
    setRole(selectedRole);
  };

  const logout = async () => {
    if (auth) {
      await signOut(auth);
    }
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage: handleSetLanguage,
        theme,
        toggleTheme,
        role,
        setRole,
        isLoggedIn: !!user,
        user,
        login,
        logout,
        examSelection,
        setExamSelection,
      }}
    >
      {!isLoading && children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
