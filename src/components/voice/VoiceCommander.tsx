
"use client";

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/app-context';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, Zap, X, Navigation, MousePointer2, Settings } from 'lucide-react';
import toast from 'react-hot-toast';

export function VoiceCommander() {
  const router = useRouter();
  const { toggleTheme, setLanguage, language, role } = useApp();
  const [isListening, setIsListening] = useState(false);
  const [lastTranscript, setLastTranscript] = useState('');
  const [isCommandMode, setIsCommandMode] = useState(false);
  const [isSupported, setIsSupported] = useState(true);
  const recognitionRef = useRef<any>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const processCommand = useCallback((transcript: string) => {
    const text = transcript.toLowerCase().trim();
    setLastTranscript(transcript);

    // Dynamic Navigation Logic
    // 1. Specific Category Deep Mapping
    const mappings: Record<string, string> = {
      // Admissions
      'medical': '/admission',
      'engineering': '/admission',
      'university': '/admission',
      'varsity': '/admission',
      'admission': '/admission',
      
      // Gov Jobs
      'bcs': '/gov-jobs',
      'government job': '/gov-jobs',
      'gov job': '/gov-jobs',
      'bank job': '/gov-jobs',
      'railway': '/gov-jobs',
      'primary teacher': '/gov-jobs',
      'job portal': '/gov-jobs',
      'sorkari cakri': '/gov-jobs',
      
      // Academic
      'academic': '/academic',
      'school': '/academic',
      'college': '/academic',
      'class': '/academic',
      'nctb': '/academic',
      
      // Skills
      'skill': '/skills',
      'web development': '/skills',
      'design': '/skills',
      'language': '/skills',
      'ielts': '/skills',
      'coding': '/skills',
      
      // System
      'home': '/',
      'dashboard': `/dashboard/${role}`,
      'login': '/login',
      'register': '/register',
      'sign up': '/register',
      'exam hub': '/exam-hub',
      'exam': '/exam-hub',
      'practice': '/exam-hub'
    };

    // Check for explicit navigation commands or just keywords
    const navMatch = text.match(/(?:go to|open|take me to|navigate to|show me|move to)\s+(.*)/);
    const target = navMatch ? navMatch[1].replace(/section|page|portal|mode/g, '').trim() : text.replace(/section|page|portal|mode/g, '').trim();

    // Find first matching keyword in the mapping
    let foundPath = '';
    let foundKey = '';
    
    for (const [key, path] of Object.entries(mappings)) {
      if (target.includes(key) || text.includes(key)) {
        foundPath = path;
        foundKey = key;
        break;
      }
    }

    if (foundPath) {
      router.push(foundPath);
      const msg = language === 'en' 
        ? `Navigating to ${foundKey.toUpperCase()}` 
        : `${foundKey.toUpperCase()} সেকশনে যাচ্ছি`;
      toast.success(msg, { icon: <Navigation className="w-4 h-4" /> });
      setIsCommandMode(false);
      return true;
    }

    // Settings Commands
    if (text.includes('theme') || text.includes('dark mode') || text.includes('light mode')) {
      toggleTheme();
      toast.success(language === 'en' ? 'Theme updated' : 'থিম পরিবর্তন করা হয়েছে', { icon: <Settings className="w-4 h-4" /> });
      setIsCommandMode(false);
      return true;
    }

    if (text.includes('bangla') || text.includes('bengali')) {
      setLanguage('bn');
      toast.success('ভাষা পরিবর্তন করা হয়েছে', { icon: '🇧🇩' });
      setIsCommandMode(false);
      return true;
    }

    if (text.includes('english')) {
      setLanguage('en');
      toast.success('Switched to English', { icon: '🇺🇸' });
      setIsCommandMode(false);
      return true;
    }

    // Interaction Commands
    if (text.includes('click')) {
      const targetText = text.replace('click', '').trim();
      const interactiveElements = Array.from(document.querySelectorAll('button, a, [role="button"]'));
      const foundTarget = interactiveElements.find(el => 
        el.textContent?.toLowerCase().includes(targetText)
      ) as HTMLElement;

      if (foundTarget) {
        foundTarget.click();
        toast.success(language === 'en' ? `Clicked "${targetText}"` : `"${targetText}" ক্লিক করা হয়েছে`, { icon: <MousePointer2 className="w-4 h-4" /> });
        setIsCommandMode(false);
        return true;
      }
    }

    // Scroll Commands
    if (text.includes('scroll down')) {
      window.scrollBy({ top: 600, behavior: 'smooth' });
      return true;
    }
    if (text.includes('scroll up')) {
      window.scrollBy({ top: -600, behavior: 'smooth' });
      return true;
    }

    return false;
  }, [router, toggleTheme, setLanguage, role, language]);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      setIsSupported(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    // Support both languages for wake-word detection
    recognition.lang = 'en-US'; 

    recognition.onresult = (event: any) => {
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript.trim().toLowerCase();
        
        // Always listen for "Orbit" or "Hey Orbit"
        if (transcript.includes('orbit')) {
          if (!isCommandMode) {
            setIsCommandMode(true);
            const wakeMsg = language === 'en' ? 'Orbit is listening...' : 'অরবিট শুনছে...';
            toast(wakeMsg, { icon: '🎙️', duration: 2000 });
          }
          
          const command = transcript.replace(/hey orbit|orbit/g, '').trim();
          if (command && event.results[i].isFinal) {
            processCommand(command);
          }
        } else if (isCommandMode && event.results[i].isFinal) {
          processCommand(transcript);
        }
      }
    };

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => {
      setIsListening(false);
      // Restart immediately to keep "Orbit" active
      if (recognitionRef.current) {
        try {
          recognitionRef.current.start();
        } catch (e) {}
      }
    };

    recognition.onerror = (event: any) => {
      if (event.error === 'no-speech' || event.error === 'audio-capture') return;
      console.warn('Speech recognition status:', event.error);
    };

    recognitionRef.current = recognition;
    
    // Initial start attempt
    try {
      recognition.start();
    } catch (e) {}

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.onend = null;
        recognitionRef.current.stop();
      }
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [language, processCommand, isCommandMode]);

  useEffect(() => {
    if (isCommandMode) {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setIsCommandMode(false), 10000); // 10s timeout
    }
  }, [isCommandMode, lastTranscript]);

  if (!isSupported) return null;

  return (
    <div className="fixed bottom-6 left-6 z-[100] flex flex-col items-start gap-3">
      <AnimatePresence>
        {isCommandMode && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: -20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.8, x: -20 }}
            className="bg-primary text-white p-4 rounded-[24px] shadow-2xl flex items-center gap-4 border border-white/20 backdrop-blur-lg"
          >
            <div className="relative">
              <Zap className="w-5 h-5 text-yellow-300 animate-pulse" />
              <div className="absolute inset-0 bg-yellow-300 blur-md opacity-50 animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold opacity-70 uppercase tracking-widest">Orbit Active</span>
              <span className="text-sm font-medium italic">"{lastTranscript || 'Waiting for command...'}"</span>
            </div>
            <button 
              onClick={() => setIsCommandMode(false)} 
              className="ml-2 hover:bg-white/20 p-1 rounded-full transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative group">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className={`w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 ${
            isCommandMode 
              ? 'bg-primary text-white ring-4 ring-primary/30' 
              : 'bg-white dark:bg-slate-900 text-primary border border-primary/10'
          }`}
          onClick={() => {
            if (!isListening) {
              try { recognitionRef.current.start(); } catch(e) {}
            }
            setIsCommandMode(!isCommandMode);
          }}
        >
          {isListening ? (
            <div className="relative">
              <Mic className={`w-6 h-6 ${isCommandMode ? 'animate-bounce' : ''}`} />
              {isCommandMode && (
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white animate-ping" />
              )}
            </div>
          ) : (
            <MicOff className="w-6 h-6 opacity-50" />
          )}
        </motion.button>
        
        {!isCommandMode && (
          <div className="absolute left-16 top-1/2 -translate-y-1/2 whitespace-nowrap bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-[10px] font-bold text-muted-foreground shadow-lg border border-primary/5 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none translate-x-2 group-hover:translate-x-0">
            {language === 'en' ? 'Just say "Hey Orbit"' : 'বলুন "হে অরবিট"'}
          </div>
        )}
      </div>
    </div>
  );
}
