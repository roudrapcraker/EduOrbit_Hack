"use client";

import React from 'react';
import { useApp } from '@/context/app-context';
import { translations } from '@/lib/translations';
import { Button } from '@/components/ui/button';
import { Moon, Sun, Globe, User, BookOpen } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export function Navbar() {
  const { language, setLanguage, theme, toggleTheme, isLoggedIn, logout, role } = useApp();
  const t = translations[language];

  const navLinks = [
    { name: 'academic', path: '/academic' },
    { name: 'admission', path: '/admission' },
    { name: 'skills', path: '/skills' },
    { name: 'govjobs', path: '/gov-jobs' },
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 glass border-b px-6 py-4 flex items-center justify-between"
    >
      <div className="flex items-center gap-2">
        <motion.div 
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.5 }}
          className="bg-primary p-2 rounded-xl shadow-lg shadow-primary/30"
        >
          <BookOpen className="text-white w-6 h-6" />
        </motion.div>
        <Link href="/" className="text-2xl font-bold font-headline text-primary">
          EduOrbit <span className="text-accent">AI</span>
        </Link>
      </div>

      <div className="hidden md:flex items-center gap-8 text-sm font-medium">
        {navLinks.map((link) => (
          <Link 
            key={link.path} 
            href={link.path} 
            className="hover:text-primary transition-colors relative group"
          >
            {t[link.name as keyof typeof t] || link.name}
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => setLanguage(language === 'en' ? 'bn' : 'en')}>
          <Globe className="w-5 h-5" />
          <span className="sr-only">Toggle Language</span>
        </Button>
        <Button variant="ghost" size="icon" onClick={toggleTheme}>
          {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
        </Button>
        
        {isLoggedIn ? (
          <div className="flex items-center gap-4">
            <Link href={`/dashboard/${role}`}>
              <Button className="rounded-full shadow-lg hover:shadow-primary/20">{t.dashboard}</Button>
            </Link>
            <Button variant="outline" size="icon" onClick={logout} className="rounded-full">
              <User className="w-5 h-5" />
            </Button>
          </div>
        ) : (
          <Link href="/login">
            <Button className="rounded-full px-6 shadow-xl hover:shadow-primary/30 transition-all transform hover:scale-105">
              {t.login}
            </Button>
          </Link>
        )}
      </div>
    </motion.nav>
  );
}
