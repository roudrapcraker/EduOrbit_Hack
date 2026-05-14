"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { useApp } from '@/context/app-context';
import { translations } from '@/lib/translations';
import { Button } from '@/components/ui/button';
import { Sparkles, ArrowRight, Play } from 'lucide-react';

export function Hero() {
  const { language } = useApp();
  const t = translations[language];

  return (
    <div className="relative overflow-hidden pt-20 pb-16 md:pt-32 md:pb-24">
      {/* Background patterns */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-30 pointer-events-none">
        <div className="absolute top-20 right-[10%] w-96 h-96 bg-primary/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-20 left-[10%] w-72 h-72 bg-accent/20 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 px-4 py-1.5 rounded-full text-primary text-sm font-semibold mb-8"
        >
          <Sparkles className="w-4 h-4" />
          <span>Next Generation Adaptive Learning</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold font-headline mb-8 max-w-4xl mx-auto leading-tight"
        >
          {t.heroTitle}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto font-body"
        >
          {t.heroSubtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button size="lg" className="rounded-full px-10 h-14 text-lg shadow-xl hover:shadow-primary/40 transition-all flex items-center gap-2">
            {t.getStarted} <ArrowRight className="w-5 h-5" />
          </Button>
          <Button size="lg" variant="outline" className="rounded-full px-10 h-14 text-lg border-2 hover:bg-accent/5 transition-all flex items-center gap-2">
            <Play className="w-5 h-5 fill-current" /> Watch Preview
          </Button>
        </motion.div>
      </div>
    </div>
  );
}