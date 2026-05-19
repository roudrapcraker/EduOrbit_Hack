
"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useUser, useAuth, useFirestore } from '@/firebase';
import { signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';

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

export interface ExamConfig {
  mode: 'MCQ' | 'Written';
  count: number;
  timeLimit: number;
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
  login: (role: Role) => void; 
  logout: () => void;
  examSelection: ExamSelection | null;
  setExamSelection: (selection: ExamSelection | null) => void;
  examConfig: ExamConfig;
  setExamConfig: (config: Partial<ExamConfig>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const USER_METADATA_KEY = 'eduorbit_user_session';
const EXPIRY_TIME = 7 * 24 * 60 * 60 * 1000; // 7 days in ms

export function AppProvider({ children }: { children: React.Node }) {
  const { user, isLoading: isUserLoading } = useUser();
  const auth = useAuth();
  const db = useFirestore();
  const [language, setLanguage] = useState<Language>('en');
  const [theme, setTheme] = useState<Theme>('light');
  const [role, setRole] = useState<Role>('student');
  const [examSelection, setExamSelection] = useState<ExamSelection | null>(null);
  
  // Voice-controlled global config
  const [examConfig, setExamConfigState] = useState<ExamConfig>({
    mode: 'MCQ',
    count: 10,
    timeLimit: 15
  });

  const setExamConfig = (newConfig: Partial<ExamConfig>) => {
    setExamConfigState(prev => ({ ...prev, ...newConfig }));
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as Theme;
    const savedLang = localStorage.getItem('language') as Language;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    }
    if (savedLang) setLanguage(savedLang);

    const checkSession = async () => {
      const sessionData = localStorage.getItem(USER_METADATA_KEY);
      if (sessionData) {
        const { loginAt, savedRole } = JSON.parse(sessionData);
        if (Date.now() - loginAt > EXPIRY_TIME) {
          localStorage.removeItem(USER_METADATA_KEY);
          if (auth) await signOut(auth);
        } else if (savedRole) {
          setRole(savedRole);
        }
      }
    };
    checkSession();
  }, [auth]);

  useEffect(() => {
    if (user && !isUserLoading) {
      const session = {
        uid: user.uid,
        savedRole: role,
        loginAt: Date.now()
      };
      localStorage.setItem(USER_METADATA_KEY, JSON.stringify(session));
    }
  }, [user, role, isUserLoading]);

  useEffect(() => {
    const fetchRole = async () => {
      if (user && db) {
        const docRef = doc(db, 'users', user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setRole(docSnap.data().role as Role);
        }
      }
    };
    fetchRole();
  }, [user, db]);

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
      localStorage.removeItem(USER_METADATA_KEY);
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
        examConfig,
        setExamConfig,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
