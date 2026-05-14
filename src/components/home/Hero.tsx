"use client";

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useApp } from '@/context/app-context';
import { translations } from '@/lib/translations';
import { Button } from '@/components/ui/button';
import { Sparkles, ArrowRight, Play, Orbit } from 'lucide-react';

export function Hero() {
  const { language } = useApp();
  const t = translations[language];
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const rotate = useTransform(scrollY, [0, 500], [0, 45]);

  return (
    <div className="relative overflow-hidden pt-20 pb-16 md:pt-32 md:pb-24 perspective-1000">
      {/* Background patterns with 3D elements */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-30 pointer-events-none">
        <motion.div 
          style={{ y: y1, rotate }}
          className="absolute top-20 right-[10%] w-96 h-96 bg-primary/20 rounded-full blur-[120px]" 
        />
        <motion.div 
          style={{ y: useTransform(scrollY, [0, 500], [0, -150]) }}
          className="absolute bottom-20 left-[10%] w-72 h-72 bg-accent/20 rounded-full blur-[100px]" 
        />
      </div>

      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 px-4 py-1.5 rounded-full text-primary text-sm font-semibold mb-8 backdrop-blur-md"
        >
          <Orbit className="w-4 h-4 animate-spin-slow" />
          <span>Next Generation Adaptive Learning</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30, rotateX: -20 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-8xl font-bold font-headline mb-8 max-w-4xl mx-auto leading-tight bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_auto] animate-gradient"
        >
          EduOrbit <span className="text-foreground">AI</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto font-body"
        >
          Master your future with the world's most advanced AI-powered educational ecosystem.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button size="lg" className="rounded-full px-12 h-16 text-xl shadow-2xl shadow-primary/40 transition-all flex items-center gap-3 bg-primary hover:bg-primary/90">
              {t.getStarted} <ArrowRight className="w-6 h-6" />
            </Button>
          </motion.div>
          
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button size="lg" variant="outline" className="rounded-full px-12 h-16 text-xl border-2 hover:bg-accent/5 backdrop-blur-sm transition-all flex items-center gap-3">
              <Play className="w-6 h-6 fill-current" /> Watch Preview
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating 3D-like elements */}
      <motion.div 
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 right-10 hidden lg:block w-32 h-32 glass rounded-3xl rotate-12 -z-10"
      />
      <motion.div 
        animate={{ 
          y: [0, 20, 0],
          rotate: [0, -10, 0]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-10 hidden lg:block w-24 h-24 glass rounded-full -z-10"
      />
    </div>
  );
}
