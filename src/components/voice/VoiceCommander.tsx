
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
    const text = transcript.toLowerCase();
    setLastTranscript(transcript);

    // Navigation Logic
    const navMatch = text.match(/(?:go to|open|take me to|navigate to|show me)\s+(.*)/);
    if (navMatch || text.includes('home') || text.includes('dashboard') || text.includes('login') || text.includes('register') || text.includes('exam hub')) {
      const destination = navMatch ? navMatch[1] : text;
      
      if (destination.includes('academic')) {
        router.push('/academic');
        toast.success('Navigating to Academic Portal', { icon: <Navigation className="w-4 h-4" /> });
      } else if (destination.includes('admission')) {
        router.push('/admission');
        toast.success('Navigating to Admissions', { icon: <Navigation className="w-4 h-4" /> });
      } else if (destination.includes('skills')) {
        router.push('/skills');
        toast.success('Navigating to Skills Development', { icon: <Navigation className="w-4 h-4" /> });
      } else if (destination.includes('government') || destination.includes('gov job') || destination.includes('job')) {
        router.push('/gov-jobs');
        toast.success('Navigating to Government Jobs', { icon: <Navigation className="w-4 h-4" /> });
      } else if (destination.includes('exam hub') || destination.includes('exam')) {
        router.push('/exam-hub');
        toast.success('Launching Exam Hub', { icon: <Navigation className="w-4 h-4" /> });
      } else if (destination.includes('home')) {
        router.push('/');
        toast.success('Back to Home', { icon: <Navigation className="w-4 h-4" /> });
      } else if (destination.includes('dashboard')) {
        router.push(`/dashboard/${role}`);
        toast.success('Opening your Dashboard', { icon: <Navigation className="w-4 h-4" /> });
      } else if (destination.includes('login')) {
        router.push('/login');
        toast.success('Opening Login', { icon: <Navigation className="w-4 h-4" /> });
      } else if (destination.includes('register') || destination.includes('sign up')) {
        router.push('/register');
        toast.success('Opening Registration', { icon: <Navigation className="w-4 h-4" /> });
      } else {
        return false;
      }
      setIsCommandMode(false);
      return true;
    }

    // Settings Commands
    if (text.includes('theme') || text.includes('dark mode') || text.includes('light mode')) {
      toggleTheme();
      toast.success('Theme updated', { icon: <Settings className="w-4 h-4" /> });
      setIsCommandMode(false);
      return true;
    }

    if (text.includes('bangla') || text.includes('bangla please')) {
      setLanguage('bn');
      toast.success('ভাষা পরিবর্তন করা হয়েছে', { icon: '🇧🇩' });
      setIsCommandMode(false);
      return true;
    }

    if (text.includes('english') || text.includes('english please')) {
      setLanguage('en');
      toast.success('Switched to English', { icon: '🇺🇸' });
      setIsCommandMode(false);
      return true;
    }

    // Interaction Commands
    if (text.includes('click')) {
      const targetText = text.replace('click', '').trim();
      const interactiveElements = Array.from(document.querySelectorAll('button, a, [role="button"]'));
      const target = interactiveElements.find(el => 
        el.textContent?.toLowerCase().includes(targetText)
      ) as HTMLElement;

      if (target) {
        target.click();
        toast.success(`Clicked "${targetText}"`, { icon: <MousePointer2 className="w-4 h-4" /> });
        setIsCommandMode(false);
        return true;
      }
    }

    // Scroll Commands
    if (text.includes('scroll down')) {
      window.scrollBy({ top: 500, behavior: 'smooth' });
      toast('Scrolling down', { icon: '⬇️' });
      return true;
    }
    if (text.includes('scroll up')) {
      window.scrollBy({ top: -500, behavior: 'smooth' });
      toast('Scrolling up', { icon: '⬆️' });
      return true;
    }

    return false;
  }, [router, toggleTheme, setLanguage, role]);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      setIsSupported(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = language === 'en' ? 'en-US' : 'bn-BD';

    recognition.onresult = (event: any) => {
      const resultsLength = event.results.length;
      for (let i = event.resultIndex; i < resultsLength; i++) {
        const transcript = event.results[i][0].transcript.trim().toLowerCase();
        
        // Always listen for "Hey Orbit" or "Orbit" to activate
        if (transcript.includes('orbit')) {
          if (!isCommandMode) {
            setIsCommandMode(true);
            toast('Orbit is listening...', { icon: '🎙️', duration: 3000 });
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
      // Automatically restart to maintain wake-word readiness
      if (recognitionRef.current) {
        try {
          recognitionRef.current.start();
        } catch (e) {
          // ignore error
        }
      }
    };

    recognition.onerror = (event: any) => {
      // Ignore background noise errors
      if (event.error === 'no-speech' || event.error === 'audio-capture') return;
      console.error('Speech recognition error', event.error);
    };

    recognitionRef.current = recognition;
    
    // Attempt auto-start (might be blocked by browser until first interaction)
    try {
      recognition.start();
    } catch (e) {
      console.log("Waiting for user gesture to enable Orbit Voice...");
    }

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
            className="bg-primary text-white p-4 rounded-[24px] shadow-2xl flex items-center gap-3 border border-white/20 backdrop-blur-lg"
          >
            <Zap className="w-5 h-5 animate-pulse text-yellow-300" />
            <div className="flex flex-col">
              <span className="text-xs font-bold opacity-80 uppercase tracking-widest">Orbit Active</span>
              <span className="text-sm font-medium">"{lastTranscript || 'Say a command...'}"</span>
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
          className={`w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all ${
            isCommandMode ? 'bg-primary text-white ring-4 ring-primary/30' : 'bg-white dark:bg-slate-900 text-primary'
          }`}
          onClick={() => {
            // Manual toggle also starts the service if it was blocked
            if (!isListening) {
              try { recognitionRef.current.start(); } catch(e) {}
            }
            setIsCommandMode(!isCommandMode);
          }}
        >
          {isListening ? (
            <div className="relative">
              <Mic className={`w-6 h-6 ${isCommandMode ? 'animate-pulse' : ''}`} />
              {isCommandMode && (
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white animate-ping" />
              )}
            </div>
          ) : (
            <MicOff className="w-6 h-6 opacity-50" />
          )}
        </motion.button>
        
        {!isCommandMode && (
          <div className="absolute left-16 top-1/2 -translate-y-1/2 whitespace-nowrap bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold text-muted-foreground shadow-sm border opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Just say "Hey Orbit"
          </div>
        )}
      </div>
    </div>
  );
}
