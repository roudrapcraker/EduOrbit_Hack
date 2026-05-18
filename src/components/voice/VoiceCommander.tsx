"use client";

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/app-context';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, Zap, X, Info } from 'lucide-react';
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

    // 1. Navigation Commands
    if (text.includes('go to') || text.includes('open')) {
      if (text.includes('academic')) router.push('/academic');
      else if (text.includes('admission')) router.push('/admission');
      else if (text.includes('skills')) router.push('/skills');
      else if (text.includes('government') || text.includes('gov job')) router.push('/gov-jobs');
      else if (text.includes('home')) router.push('/');
      else if (text.includes('dashboard')) router.push(`/dashboard/${role}`);
      else if (text.includes('login')) router.push('/login');
      else if (text.includes('register') || text.includes('sign up')) router.push('/register');
      
      toast.success(`Navigating to ${text.split('to ')[1] || 'requested page'}`, { icon: '🚀' });
      setIsCommandMode(false);
      return true;
    }

    // 2. Setting Commands
    if (text.includes('toggle theme') || text.includes('change theme') || text.includes('dark mode') || text.includes('light mode')) {
      toggleTheme();
      toast.success('Theme updated', { icon: '🌓' });
      setIsCommandMode(false);
      return true;
    }

    if (text.includes('switch to bangla') || text.includes('bangla please')) {
      setLanguage('bn');
      toast.success('ভাষা পরিবর্তন করা হয়েছে', { icon: '🇧🇩' });
      setIsCommandMode(false);
      return true;
    }

    if (text.includes('switch to english') || text.includes('english please')) {
      setLanguage('en');
      toast.success('Switched to English', { icon: '🇺🇸' });
      setIsCommandMode(false);
      return true;
    }

    // 3. Interaction Commands ("Click [Button Text]")
    if (text.includes('click')) {
      const targetText = text.replace('click', '').trim();
      const buttons = Array.from(document.querySelectorAll('button, a'));
      const target = buttons.find(el => 
        el.textContent?.toLowerCase().includes(targetText)
      ) as HTMLElement;

      if (target) {
        target.click();
        toast.success(`Clicked "${targetText}"`, { icon: '🖱️' });
        setIsCommandMode(false);
        return true;
      }
    }

    // 4. Scroll Commands
    if (text.includes('scroll down')) {
      window.scrollBy({ top: 500, behavior: 'smooth' });
      return true;
    }
    if (text.includes('scroll up')) {
      window.scrollBy({ top: -500, behavior: 'smooth' });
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
        
        // Wake Word Detection
        if (transcript.includes('hey orbit') || transcript.includes('hey output') || transcript.includes('orbit')) {
          if (!isCommandMode) {
            setIsCommandMode(true);
            toast('Orbit is listening...', { icon: '🎙️' });
          }
          
          const command = transcript.replace(/hey orbit|orbit/g, '').trim();
          if (command && i === resultsLength - 1 && event.results[i].isFinal) {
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
      // Automatically restart to keep listening for wake word
      if (recognitionRef.current) {
        try {
          recognitionRef.current.start();
        } catch (e) {
          // ignore error if already started
        }
      }
    };

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error', event.error);
      if (event.error === 'not-allowed') {
        toast.error('Microphone access denied. Please enable it to use Orbit Voice.');
      }
    };

    recognitionRef.current = recognition;
    recognition.start();

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.onend = null;
        recognitionRef.current.stop();
      }
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [language, processCommand, isCommandMode]);

  // Auto-close command mode after inactivity
  useEffect(() => {
    if (isCommandMode) {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setIsCommandMode(false), 8000);
    }
  }, [isCommandMode, lastTranscript]);

  if (!isSupported) {
    return (
      <div className="fixed bottom-6 left-6 z-[100] group">
        <div className="bg-red-100 text-red-600 p-3 rounded-full shadow-lg">
          <Info className="w-6 h-6" />
        </div>
        <div className="absolute left-14 top-1/2 -translate-y-1/2 bg-white p-2 rounded-lg shadow-xl text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity w-48 pointer-events-none">
          Voice commands are not supported in this browser. Try Chrome or Edge.
        </div>
      </div>
    );
  }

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

      <div className="relative">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className={`w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all ${
            isCommandMode ? 'bg-primary text-white ring-4 ring-primary/30' : 'bg-white dark:bg-slate-900 text-primary'
          }`}
          onClick={() => setIsCommandMode(!isCommandMode)}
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
        
        {!isCommandMode && isSupported && (
          <div className="absolute left-16 top-1/2 -translate-y-1/2 whitespace-nowrap bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold text-muted-foreground shadow-sm border opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Say "Hey Orbit"
          </div>
        )}
      </div>
      
      {!isCommandMode && (
        <span className="text-[10px] font-bold text-muted-foreground/60 ml-2">
          Voice Control Active
        </span>
      )}
    </div>
  );
}
