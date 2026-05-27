"use client";

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/app-context';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, Zap, X, Navigation, MousePointer2, Settings, Target, Clock, FileText } from 'lucide-react';
import toast from 'react-hot-toast';

export function VoiceCommander() {
  const router = useRouter();
  const { toggleTheme, setLanguage, language, role, examConfig, setExamConfig } = useApp();
  const [isListening, setIsListening] = useState(false);
  const [lastTranscript, setLastTranscript] = useState('');
  const [isCommandMode, setIsCommandMode] = useState(false);
  const [isSupported, setIsSupported] = useState(true);
  const recognitionRef = useRef<any>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const processCommand = useCallback((transcript: string) => {
    const text = transcript.toLowerCase().trim();
    setLastTranscript(transcript);

    // 1. Setting Config Commands (e.g., "Set questions to 20", "Set timer to 15")
    const questionMatch = text.match(/(\d+)\s*(?:questions|question|mcq|mcqs)/);
    if (questionMatch) {
      const count = parseInt(questionMatch[1]);
      if (count >= 1 && count <= 100) {
        setExamConfig({ count });
        toast.success(language === 'en' ? `Questions set to ${count}` : `প্রশ্ন সংখ্যা ${count} সেট করা হয়েছে`, { icon: <Target className="w-4 h-4" /> });
        setIsCommandMode(false);
        return true;
      }
    }

    const timerMatch = text.match(/(?:timer|time)\s*(?:to|at)?\s*(\d+)/);
    if (timerMatch) {
      const mins = parseInt(timerMatch[1]);
      if (mins >= 1 && mins <= 180) {
        setExamConfig({ timeLimit: mins });
        toast.success(language === 'en' ? `Timer set to ${mins} minutes` : `টাইমার ${mins} মিনিট সেট করা হয়েছে`, { icon: <Clock className="w-4 h-4" /> });
        setIsCommandMode(false);
        return true;
      }
    }

    if (text.includes('mcq mode') || text.includes('mcq type')) {
      setExamConfig({ mode: 'MCQ' });
      toast.success('Assessment mode: MCQ', { icon: <Target className="w-4 h-4" /> });
      setIsCommandMode(false);
      return true;
    }

    if (text.includes('written mode') || text.includes('written type')) {
      setExamConfig({ mode: 'Written' });
      toast.success('Assessment mode: Written', { icon: <FileText className="w-4 h-4" /> });
      setIsCommandMode(false);
      return true;
    }

    // 2. Navigation Mapping
    const mappings: Record<string, string> = {
      'medical': '/admission',
      'engineering': '/admission',
      'university': '/admission',
      'varsity': '/admission',
      'admission': '/admission',
      'bcs': '/gov-jobs',
      'government job': '/gov-jobs',
      'gov job': '/gov-jobs',
      'bank job': '/gov-jobs',
      'railway': '/gov-jobs',
      'primary teacher': '/gov-jobs',
      'job portal': '/gov-jobs',
      'academic': '/academic',
      'school': '/academic',
      'college': '/academic',
      'skill': '/skills',
      'web development': '/skills',
      'design': '/skills',
      'language': '/skills',
      'ielts': '/skills',
      'coding': '/skills',
      'home': '/',
      'dashboard': `/dashboard/${role}`,
      'login': '/login',
      'register': '/register',
      'exam hub': '/exam-hub',
      'practice': '/exam-hub'
    };

    const navMatch = text.match(/(?:go to|open|take me to|navigate to|show me|move to)\s+(.*)/);
    const navTarget = navMatch ? navMatch[1].replace(/section|page|portal|mode/g, '').trim() : '';

    for (const [key, path] of Object.entries(mappings)) {
      if ((navTarget && navTarget.includes(key)) || (!navTarget && text === key)) {
        router.push(path);
        toast.success(`Opening ${key.toUpperCase()}`, { icon: <Navigation className="w-4 h-4" /> });
        setIsCommandMode(false);
        return true;
      }
    }

    // 3. System Commands
    if (text.includes('theme') || text.includes('dark mode') || text.includes('light mode')) {
      toggleTheme();
      setIsCommandMode(false);
      return true;
    }

    if (text.includes('bangla') || text.includes('bengali')) {
      setLanguage('bn');
      setIsCommandMode(false);
      return true;
    }

    if (text.includes('english')) {
      setLanguage('en');
      setIsCommandMode(false);
      return true;
    }

    // 4. Intelligent Click-Anywhere (Matches text of cards, buttons, tabs)
    const candidates = Array.from(document.querySelectorAll('button, a, [role="button"], .card-title, h3, span')) as HTMLElement[];
    const targetElement = candidates.find(el => {
      const elText = el.textContent?.toLowerCase().trim();
      return elText && (elText === text || elText.includes(text));
    });

    if (targetElement) {
      targetElement.click();
      toast.success(language === 'en' ? `Selecting ${text}` : `${text} নির্বাচন করা হচ্ছে`, { icon: <MousePointer2 className="w-4 h-4" /> });
      setIsCommandMode(false);
      return true;
    }

    return false;
  }, [router, toggleTheme, setLanguage, role, language, setExamConfig]);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      setIsSupported(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US'; 

    recognition.onresult = (event: any) => {
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript.trim().toLowerCase();
        
        if (transcript.includes('orbit')) {
          if (!isCommandMode) {
            setIsCommandMode(true);
            toast('Orbit Active', { icon: '🎙️', duration: 1500 });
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
      if (recognitionRef.current) {
        try { recognitionRef.current.start(); } catch (e) {}
      }
    };

    recognition.onerror = (event: any) => {
      if (event.error === 'no-speech' || event.error === 'audio-capture') return;
    };

    recognitionRef.current = recognition;
    try { recognition.start(); } catch (e) {}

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
      timeoutRef.current = setTimeout(() => setIsCommandMode(false), 8000);
    }
  }, [isCommandMode]);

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
            <div className="flex flex-col max-w-[150px]">
              <span className="text-[10px] font-bold opacity-70 uppercase tracking-widest">Listening</span>
              <span className="text-xs font-medium italic truncate">"{lastTranscript || 'Try "Design" or "20 questions"'}"</span>
            </div>
            <button onClick={() => setIsCommandMode(false)} className="ml-2 hover:bg-white/20 p-1 rounded-full">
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
          onClick={() => setIsCommandMode(!isCommandMode)}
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
      </div>
    </div>
  );
}
