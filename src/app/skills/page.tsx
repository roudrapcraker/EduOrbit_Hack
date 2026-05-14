
"use client";

import React, { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ArrowLeft, BrainCircuit, Code, Palette, Globe, Laptop, CheckSquare, Square } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function SkillsPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [selection, setSelection] = useState({
    category: '',
    topic: '',
    subTopics: [] as string[]
  });

  const categories = [
    { name: 'Technology', icon: Code, color: 'text-blue-500' },
    { name: 'Design', icon: Palette, color: 'text-pink-500' },
    { name: 'Language', icon: Globe, color: 'text-green-500' },
    { name: 'Business', icon: Laptop, color: 'text-purple-500' }
  ];

  const topics: Record<string, string[]> = {
    'Technology': ['Web Development', 'Python Programming', 'Data Science', 'AI Foundations'],
    'Design': ['UI/UX Design', 'Graphic Design', 'Motion Graphics', 'Figma Mastery'],
    'Language': ['IELTS Preparation', 'Spoken English', 'Business Communication', 'French Basics'],
    'Business': ['Digital Marketing', 'Public Speaking', 'Product Management', 'Entrepreneurship']
  };

  const skillSubTopics: Record<string, string[]> = {
    'Web Development': ['HTML/CSS', 'React JS', 'Node.js', 'Next.js', 'Database Design'],
    'IELTS Preparation': ['Listening', 'Reading', 'Writing', 'Speaking', 'Full Mock'],
    'UI/UX Design': ['User Research', 'Wireframing', 'Prototyping', 'Visual Design'],
    'Python Programming': ['Basics', 'Data Structures', 'Algorithms', 'Automation']
  };

  const handleNextStep = (field: string, value: any) => {
    setSelection({ ...selection, [field]: value });
    setStep(step + 1);
  };

  const handleToggleSubTopic = (st: string) => {
    setSelection(prev => {
      if (st === 'All Skills') return { ...prev, subTopics: prev.subTopics.includes('All Skills') ? [] : ['All Skills'] };
      const newSTs = prev.subTopics.includes(st) 
        ? prev.subTopics.filter(t => t !== st) 
        : [...prev.subTopics.filter(t => t !== 'All Skills'), st];
      return { ...prev, subTopics: newSTs };
    });
  };

  const currentTopics = topics[selection.category] || [];
  const currentSubTopics = skillSubTopics[selection.topic] || ['Introduction', 'Intermediate', 'Advanced Case Studies'];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-6 py-20 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold font-headline mb-4">Skills Development</h1>
          <p className="text-muted-foreground text-lg">Validate your expertise and prepare for professional certifications.</p>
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
            <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {categories.map((c) => (
                <Card key={c.name} className="rounded-[24px] cursor-pointer hover:border-primary border-2 border-transparent transition-all shadow-lg overflow-hidden group" onClick={() => handleNextStep('category', c.name)}>
                  <CardContent className="p-10 text-center flex flex-col items-center">
                    <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <c.icon className={`w-8 h-8 ${c.color}`} />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{c.name}</h3>
                    <p className="text-muted-foreground">Master {c.name.toLowerCase()} domain.</p>
                  </CardContent>
                </Card>
              ))}
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <Button variant="ghost" onClick={() => setStep(1)} className="gap-2"><ArrowLeft className="w-4 h-4" /> Category</Button>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {currentTopics.map((t) => (
                  <Card key={t} className="rounded-[20px] cursor-pointer border hover:border-accent hover:shadow-xl transition-all" onClick={() => handleNextStep('topic', t)}>
                    <CardContent className="p-6 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <BrainCircuit className="text-accent w-6 h-6" />
                        <span className="font-bold text-lg">{t}</span>
                      </div>
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <Button variant="ghost" onClick={() => setStep(2)} className="gap-2"><ArrowLeft className="w-4 h-4" /> Skill</Button>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <Card 
                  className={`rounded-[20px] cursor-pointer border-2 transition-all ${selection.subTopics.includes('All Skills') ? 'border-primary bg-primary/5' : 'border-muted'}`}
                  onClick={() => handleToggleSubTopic('All Skills')}
                >
                  <CardContent className="p-6 flex items-center gap-4">
                    {selection.subTopics.includes('All Skills') ? <CheckSquare className="text-primary" /> : <Square className="text-muted-foreground" />}
                    <span className="font-bold text-xl">Comprehensive Mastery</span>
                  </CardContent>
                </Card>
                {currentSubTopics.map((st) => (
                  <Card 
                    key={st} 
                    className={`rounded-[20px] cursor-pointer border-2 transition-all ${selection.subTopics.includes(st) ? 'border-primary bg-primary/5' : 'border-muted'}`}
                    onClick={() => handleToggleSubTopic(st)}
                  >
                    <CardContent className="p-6 flex items-center gap-4">
                      {selection.subTopics.includes(st) ? <CheckSquare className="text-primary" /> : <Square className="text-muted-foreground" />}
                      <span className="font-semibold">{st}</span>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <Button onClick={() => router.push('/exam-hub')} disabled={selection.subTopics.length === 0} className="w-full h-14 rounded-2xl font-bold shadow-xl">Take Certification Exam</Button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
