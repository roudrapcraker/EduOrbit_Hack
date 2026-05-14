
"use client";

import React, { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, GraduationCap, ArrowLeft, Book, CheckSquare, Square } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function AcademicPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [selection, setSelection] = useState({
    medium: '',
    class: '',
    subject: '',
    topics: [] as string[]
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

  const subjects = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'ICT', 'Bangla', 'Higher Math'];

  const nctbTopics: Record<string, string[]> = {
    'Mathematics': ['Algebra', 'Geometry', 'Trigonometry', 'Statistics', 'Sets and Functions', 'Logarithms'],
    'Higher Math': ['Calculus', 'Vectors', 'Coordinate Geometry', 'Probability', 'Matrix'],
    'Physics': ['Mechanics', 'Heat and Thermodynamics', 'Light and Optics', 'Electricity', 'Modern Physics', 'Astronomy'],
    'Chemistry': ['Atomic Structure', 'Periodic Table', 'Chemical Bonds', 'Organic Chemistry', 'Qualitative Chemistry'],
    'Biology': ['Cell Biology', 'Plant Physiology', 'Human Physiology', 'Genetics', 'Evolution', 'Ecology'],
    'English': ['Grammar', 'Composition', 'Literature', 'Vocabulary', 'Parts of Speech'],
    'ICT': ['Digital Logic', 'Web Design', 'Networking', 'Database', 'Programming (C)']
  };

  const handleNextStep = (field: string, value: any) => {
    setSelection({ ...selection, [field]: value });
    setStep(step + 1);
  };

  const handleToggleTopic = (topic: string) => {
    setSelection(prev => {
      if (topic === 'Whole Book') {
        return { ...prev, topics: prev.topics.includes('Whole Book') ? [] : ['Whole Book'] };
      }
      const newTopics = prev.topics.includes(topic) 
        ? prev.topics.filter(t => t !== topic) 
        : [...prev.topics.filter(t => t !== 'Whole Book'), topic];
      return { ...prev, topics: newTopics };
    });
  };

  const handleBack = () => setStep(step - 1);

  const startExam = () => {
    router.push('/exam-hub');
  };

  const classesList = getClasses();
  const currentTopics = nctbTopics[selection.subject] || ['General Practice'];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-6 py-20 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold font-headline mb-4">Academic Portal</h1>
          <p className="text-muted-foreground text-lg">Follow the steps to select your NCTB book chapters.</p>
        </div>

        <div className="flex justify-between items-center mb-12 max-w-sm mx-auto">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all ${step >= s ? 'bg-primary text-white' : 'bg-muted text-muted-foreground'}`}>
                {s}
              </div>
              {s < 4 && <div className={`h-1 w-6 rounded-full ${step > s ? 'bg-primary' : 'bg-muted'}`} />}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {mediums.map((m) => (
                <Card key={m.name} className="rounded-[24px] cursor-pointer hover:border-primary border-2 border-transparent transition-all shadow-lg overflow-hidden group" onClick={() => handleNextStep('medium', m.name)}>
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
            <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <Button variant="ghost" onClick={handleBack} className="gap-2"><ArrowLeft className="w-4 h-4" /> Back</Button>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {classesList.map((c) => (
                  <Card key={c} className="rounded-[20px] cursor-pointer hover:bg-primary hover:text-white transition-all border-none shadow-md" onClick={() => handleNextStep('class', c)}>
                    <CardContent className="p-6 text-center font-bold">{c}</CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <Button variant="ghost" onClick={handleBack} className="gap-2"><ArrowLeft className="w-4 h-4" /> Back</Button>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {subjects.map((s) => (
                  <Card key={s} className="rounded-[20px] cursor-pointer border hover:border-accent hover:shadow-xl transition-all" onClick={() => handleNextStep('subject', s)}>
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

          {step === 4 && (
            <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
              <div className="flex items-center justify-between">
                <Button variant="ghost" onClick={handleBack} className="gap-2"><ArrowLeft className="w-4 h-4" /> Back</Button>
                <div className="text-sm font-bold bg-primary/10 text-primary px-4 py-1.5 rounded-full">{selection.subject} Selection</div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Card 
                  className={`rounded-[20px] cursor-pointer border-2 transition-all ${selection.topics.includes('Whole Book') ? 'border-primary bg-primary/5' : 'border-muted hover:border-primary/50'}`}
                  onClick={() => handleToggleTopic('Whole Book')}
                >
                  <CardContent className="p-6 flex items-center gap-4">
                    {selection.topics.includes('Whole Book') ? <CheckSquare className="text-primary" /> : <Square className="text-muted-foreground" />}
                    <span className="font-bold text-xl text-primary">Full NCTB Book</span>
                  </CardContent>
                </Card>

                {currentTopics.map((topic) => (
                  <Card 
                    key={topic} 
                    className={`rounded-[20px] cursor-pointer border-2 transition-all ${selection.topics.includes(topic) ? 'border-primary bg-primary/5' : 'border-muted hover:border-primary/30'}`}
                    onClick={() => handleToggleTopic(topic)}
                  >
                    <CardContent className="p-6 flex items-center gap-4">
                      {selection.topics.includes(topic) ? <CheckSquare className="text-primary" /> : <Square className="text-muted-foreground" />}
                      <span className="font-semibold">{topic}</span>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Button 
                onClick={startExam} 
                disabled={selection.topics.length === 0} 
                className="w-full h-14 rounded-2xl text-lg font-bold shadow-xl"
              >
                Proceed to Exam Hub
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
