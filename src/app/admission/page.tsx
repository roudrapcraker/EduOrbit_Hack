"use client";

import React, { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, GraduationCap, ArrowLeft, Building2, Stethoscope, Search, CheckSquare, Square } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/app-context';
import { translations } from '@/lib/translations';

export default function AdmissionPage() {
  const router = useRouter();
  const { language } = useApp();
  const t = translations[language];
  const [step, setStep] = useState(1);
  const [selection, setSelection] = useState({
    target: '',
    subject: '',
    topics: [] as string[]
  });

  const targets = [
    { name: language === 'en' ? 'Engineering' : 'ইঞ্জিনিয়ারিং', icon: Building2, color: 'text-orange-500', subjects: ['Mathematics', 'Physics', 'Chemistry', 'English'] },
    { name: language === 'en' ? 'Medical' : 'মেডিকেল', icon: Stethoscope, color: 'text-red-500', subjects: ['Biology', 'Chemistry', 'Physics', 'General Knowledge', 'English'] },
    { name: language === 'en' ? 'University (Unit-A)' : 'বিশ্ববিদ্যালয় (এ-ইউনিট)', icon: GraduationCap, color: 'text-blue-500', subjects: ['Math', 'Physics', 'Chemistry', 'Biology'] },
    { name: language === 'en' ? 'University (Unit-B/C/D)' : 'বিশ্ববিদ্যালয় (বি/সি/ডি)', icon: Search, color: 'text-purple-500', subjects: ['Bangla', 'English', 'General Knowledge', 'Analytical'] }
  ];

  const admissionTopics: Record<string, string[]> = {
    'Mathematics': ['Calculus', 'Complex Numbers', 'Trigonometry', 'Statics & Dynamics', 'Vectors'],
    'Physics': ['Mechanics', 'Electricity', 'Wave & Optics', 'Modern Physics', 'Thermodynamics'],
    'Chemistry': ['Organic Chemistry', 'Periodic Properties', 'Solutions & Solubility', 'Inorganic Chemistry'],
    'Biology': ['Botany', 'Zoology', 'Human Physiology', 'Cell Biology', 'Genetics'],
    'General Knowledge': ['Bangladesh History', 'International Affairs', 'Recent Events', 'Geography'],
    'Bangla': ['Grammar', 'Literature (Selected)', 'Vocabulary', 'Idioms'],
    'English': ['Reading Comprehension', 'Sentence Correction', 'Vocabulary', 'Grammar'],
    'Analytical': ['Critical Reasoning', 'Data Sufficiency', 'Logic Puzzles']
  };

  const handleNextStep = (field: string, value: any) => {
    setSelection({ ...selection, [field]: value });
    setStep(step + 1);
  };

  const handleToggleTopic = (topic: string) => {
    setSelection(prev => {
      if (topic === 'All Topics') return { ...prev, topics: prev.topics.includes('All Topics') ? [] : ['All Topics'] };
      const newTopics = prev.topics.includes(topic) 
        ? prev.topics.filter(t => t !== topic) 
        : [...prev.topics.filter(t => t !== 'All Topics'), topic];
      return { ...prev, topics: newTopics };
    });
  };

  const currentSubjects = targets.find(t => t.name === (selection.target || ''))?.subjects || [];
  const currentTopics = admissionTopics[selection.subject] || ['General Practice'];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-6 py-20 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold font-headline mb-4">{t.admission} {language === 'en' ? 'Portal' : 'পোর্টাল'}</h1>
          <p className="text-muted-foreground text-lg">{language === 'en' ? 'Prepare for University Admission exams with targeted topics.' : 'লক্ষ্যযুক্ত টপিকের মাধ্যমে বিশ্ববিদ্যালয়ের ভর্তি পরীক্ষার প্রস্তুতি নিন।'}</p>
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
              {targets.map((t) => (
                <Card key={t.name} className="rounded-[24px] cursor-pointer hover:border-primary border-2 border-transparent transition-all shadow-lg overflow-hidden group" onClick={() => handleNextStep('target', t.name)}>
                  <CardContent className="p-10 text-center flex flex-col items-center">
                    <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <t.icon className={`w-8 h-8 ${t.color}`} />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{t.name}</h3>
                    <p className="text-sm text-muted-foreground">{language === 'en' ? `Expert prep for ${t.name} exams.` : `${t.name} পরীক্ষার বিশেষজ্ঞ প্রস্তুতি।`}</p>
                  </CardContent>
                </Card>
              ))}
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <Button variant="ghost" onClick={() => setStep(1)} className="gap-2"><ArrowLeft className="w-4 h-4" /> {t.units}</Button>
              <h2 className="text-2xl font-bold text-center mb-8">{t.selectSubject}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {currentSubjects.map((s) => (
                  <Card key={s} className="rounded-[20px] cursor-pointer border hover:border-accent hover:shadow-xl transition-all" onClick={() => handleNextStep('subject', s)}>
                    <CardContent className="p-6 flex items-center justify-between">
                      <span className="font-bold text-lg">{s}</span>
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <Button variant="ghost" onClick={() => setStep(2)} className="gap-2"><ArrowLeft className="w-4 h-4" /> {t.selectSubject}</Button>
              <h2 className="text-2xl font-bold text-center mb-8">{t.selectTopic}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Card 
                  className={`rounded-[20px] cursor-pointer border-2 transition-all ${selection.topics.includes('All Topics') ? 'border-primary bg-primary/5' : 'border-muted'}`}
                  onClick={() => handleToggleTopic('All Topics')}
                >
                  <CardContent className="p-6 flex items-center gap-4">
                    {selection.topics.includes('All Topics') ? <CheckSquare className="text-primary" /> : <Square className="text-muted-foreground" />}
                    <span className="font-bold text-xl">{t.fullQuestionBank}</span>
                  </CardContent>
                </Card>
                {currentTopics.map((topic) => (
                  <Card 
                    key={topic} 
                    className={`rounded-[20px] cursor-pointer border-2 transition-all ${selection.topics.includes(topic) ? 'border-primary bg-primary/5' : 'border-muted'}`}
                    onClick={() => handleToggleTopic(topic)}
                  >
                    <CardContent className="p-6 flex items-center gap-4">
                      {selection.topics.includes(topic) ? <CheckSquare className="text-primary" /> : <Square className="text-muted-foreground" />}
                      <span className="font-semibold">{topic}</span>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <Button onClick={() => router.push('/exam-hub')} disabled={selection.topics.length === 0} className="w-full h-14 rounded-2xl font-bold shadow-xl">{t.startExam}</Button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
