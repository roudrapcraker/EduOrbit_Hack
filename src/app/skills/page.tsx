
"use client";

import React, { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ArrowLeft, BrainCircuit, Code, Palette, Globe, Laptop } from 'lucide-react';

export default function SkillsPage() {
  const [step, setStep] = useState(1);
  const [selection, setSelection] = useState({
    category: '',
    topic: ''
  });

  const categories = [
    { name: 'Technology', icon: Code, color: 'text-blue-500' },
    { name: 'Design', icon: Palette, color: 'text-pink-500' },
    { name: 'Language', icon: Globe, color: 'text-green-500' },
    { name: 'Business', icon: Laptop, color: 'text-purple-500' }
  ];

  const topics = {
    'Technology': ['Web Development', 'Python Programming', 'Data Science', 'AI Foundations'],
    'Design': ['UI/UX Design', 'Graphic Design', 'Motion Graphics', 'Figma Mastery'],
    'Language': ['IELTS Preparation', 'Spoken English', 'Business Communication', 'French Basics'],
    'Business': ['Digital Marketing', 'Public Speaking', 'Product Management', 'Entrepreneurship']
  };

  const handleNext = (field: string, value: string) => {
    setSelection({ ...selection, [field]: value });
    setStep(step + 1);
  };

  const handleBack = () => setStep(step - 1);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-6 py-20 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold font-headline mb-4">Skills Development</h1>
          <p className="text-muted-foreground text-lg">Test your professional competency and earn certifications.</p>
        </div>

        <div className="flex justify-between items-center mb-12 max-w-xs mx-auto">
          {[1, 2].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${step >= s ? 'bg-primary text-white' : 'bg-muted text-muted-foreground'}`}>
                {s}
              </div>
              {s < 2 && <div className={`h-1 w-8 rounded-full ${step > s ? 'bg-primary' : 'bg-muted'}`} />}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {categories.map((c) => (
                <Card 
                  key={c.name} 
                  className="rounded-[24px] cursor-pointer hover:border-primary border-2 border-transparent transition-all shadow-lg hover:shadow-2xl overflow-hidden group"
                  onClick={() => handleNext('category', c.name)}
                >
                  <CardContent className="p-10 text-center flex flex-col items-center">
                    <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <c.icon className={`w-8 h-8 ${c.color}`} />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{c.name}</h3>
                    <p className="text-muted-foreground">Upskill yourself in the {c.name.toLowerCase()} domain.</p>
                  </CardContent>
                </Card>
              ))}
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <Button variant="ghost" onClick={handleBack} className="flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" /> Back to Categories
              </Button>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(topics[selection.category as keyof typeof topics] || []).map((t) => (
                  <Card 
                    key={t} 
                    className="rounded-[20px] cursor-pointer border hover:border-accent hover:shadow-xl transition-all"
                    onClick={() => {
                        window.location.href = '/exam-hub';
                    }}
                  >
                    <CardContent className="p-6 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center">
                          <BrainCircuit className="text-accent w-6 h-6" />
                        </div>
                        <span className="font-bold text-lg">{t}</span>
                      </div>
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
