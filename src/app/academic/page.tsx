
"use client";

import React, { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, GraduationCap, ArrowLeft, Book } from 'lucide-react';

export default function AcademicPage() {
  const [step, setStep] = useState(1);
  const [selection, setSelection] = useState({
    medium: '',
    class: '',
    subject: ''
  });

  const mediums = [
    { name: 'Bangla Version', desc: 'National Curriculum (NCTB) in Bangla' },
    { name: 'English Version', desc: 'National Curriculum (NCTB) in English' },
    { name: 'English Medium', desc: 'Edexcel / Cambridge Curriculum' }
  ];
  
  const getClasses = () => {
    if (selection.medium === 'English Medium') {
      return [
        ...Array.from({ length: 10 }, (_, i) => `Grade ${i + 1}`),
        'O Level',
        'A Level (AS)',
        'A Level (A2)'
      ];
    }
    return Array.from({ length: 12 }, (_, i) => `Class ${i + 1}`);
  };

  const subjects = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'ICT', 'Bangla'];

  const handleNext = (field: string, value: string) => {
    setSelection({ ...selection, [field]: value });
    setStep(step + 1);
  };

  const handleBack = () => setStep(step - 1);

  const classesList = getClasses();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-6 py-20 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold font-headline mb-4">Academic Portal</h1>
          <p className="text-muted-foreground text-lg">Follow the steps to start your specialized practice.</p>
        </div>

        <div className="flex justify-between items-center mb-12 max-w-xs mx-auto">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${step >= s ? 'bg-primary text-white' : 'bg-muted text-muted-foreground'}`}>
                {s}
              </div>
              {s < 3 && <div className={`h-1 w-8 rounded-full ${step > s ? 'bg-primary' : 'bg-muted'}`} />}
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
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {mediums.map((m) => (
                <Card 
                  key={m.name} 
                  className="rounded-[24px] cursor-pointer hover:border-primary border-2 border-transparent transition-all shadow-lg hover:shadow-2xl overflow-hidden group"
                  onClick={() => handleNext('medium', m.name)}
                >
                  <CardContent className="p-8 text-center flex flex-col items-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <Book className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-2 leading-tight">{m.name}</h3>
                    <p className="text-sm text-muted-foreground">{m.desc}</p>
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
              <div className="flex items-center justify-between">
                <Button variant="ghost" onClick={handleBack} className="flex items-center gap-2">
                  <ArrowLeft className="w-4 h-4" /> Back to Medium
                </Button>
                <div className="px-4 py-1.5 bg-primary/10 rounded-full text-xs font-bold text-primary">
                  Selected: {selection.medium}
                </div>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {classesList.map((c) => (
                  <Card 
                    key={c} 
                    className="rounded-[20px] cursor-pointer hover:bg-primary hover:text-white transition-all border-none shadow-md"
                    onClick={() => handleNext('class', c)}
                  >
                    <CardContent className="p-6 text-center">
                      <span className="font-bold text-sm md:text-base">{c}</span>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
               <div className="flex items-center justify-between">
                <Button variant="ghost" onClick={handleBack} className="flex items-center gap-2">
                  <ArrowLeft className="w-4 h-4" /> Back to Grades
                </Button>
                <div className="px-4 py-1.5 bg-accent/10 rounded-full text-xs font-bold text-accent">
                  {selection.medium} • {selection.class}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {subjects.map((s) => (
                  <Card 
                    key={s} 
                    className="rounded-[20px] cursor-pointer border hover:border-accent hover:shadow-xl transition-all"
                    onClick={() => {
                        setSelection({ ...selection, subject: s });
                        window.location.href = '/exam-hub';
                    }}
                  >
                    <CardContent className="p-6 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center">
                          <GraduationCap className="text-accent w-6 h-6" />
                        </div>
                        <span className="font-bold text-lg">{s}</span>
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
