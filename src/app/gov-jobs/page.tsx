"use client";

import React, { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ArrowLeft, Shield, Award, Landmark, BookOpen, TrainFront, Scale, Calculator, Gavel, FileText, CheckSquare, Square } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/app-context';
import { translations } from '@/lib/translations';

export default function GovJobsPage() {
  const router = useRouter();
  const { language } = useApp();
  const t = translations[language];
  const [step, setStep] = useState(1);
  const [selection, setSelection] = useState({
    examType: '',
    subject: '',
    topics: [] as string[]
  });

  const exams = [
    { name: language === 'en' ? 'BCS Preliminary' : 'বিসিএস প্রিলিমিনারি', icon: Shield, color: 'text-indigo-600', subjects: ['Bangla', 'English', 'GK BD', 'GK Int', 'Math', 'Mental Ability', 'ICT', 'Ethics & Geography'] },
    { name: language === 'en' ? 'Bank Jobs (Gov & Pvt)' : 'ব্যাংক জবস', icon: Landmark, color: 'text-teal-600', subjects: ['Math', 'English', 'ICT', 'GK Banking', 'Bangla'] },
    { name: language === 'en' ? 'Primary Teacher' : 'প্রাথমিক শিক্ষক', icon: BookOpen, color: 'text-orange-600', subjects: ['Bangla', 'English', 'Mathematics', 'GK'] },
    { name: language === 'en' ? 'NTRCA (Teacher Reg)' : 'এনটিআরসিএ', icon: Award, color: 'text-pink-600', subjects: ['School Level', 'College Level', 'School Level-2'] },
    { name: language === 'en' ? 'Railway Recruitment' : 'রেলওয়ে নিয়োগ', icon: TrainFront, color: 'text-slate-600', subjects: ['General Knowledge', 'Math', 'English', 'Bangla'] },
    { name: language === 'en' ? 'Defense & Police' : 'ডিফেন্স ও পুলিশ', icon: Scale, color: 'text-red-700', subjects: ['General IQ', 'English', 'Math', 'Bangla'] }
  ];

  const jobTopics: Record<string, string[]> = {
    'Math': ['Percentage', 'Profit & Loss', 'Interest', 'Algebra', 'Trigonometry', 'Geometry', 'Logarithm', 'Set & Function'],
    'Bangla': ['Literature (Ancient)', 'Literature (Modern)', 'Grammar', 'Spelling', 'Vocabulary', 'Idioms'],
    'English': ['Parts of Speech', 'Tense', 'Vocabulary', 'Idioms', 'Sentence Correction', 'Translation'],
    'GK BD': ['Liberation War', 'Geography', 'Economy', 'Recent Bangladesh', 'Constitution', 'History'],
    'GK Int': ['Global Politics', 'International Orgs', 'Recent World', 'Science & Tech'],
    'ICT': ['Computer Basics', 'Networking', 'Internet', 'Software', 'Programming'],
    'Mental Ability': ['Pattern Recognition', 'Logical Deduction', 'Numerical Series', 'Blood Relation']
  };

  const handleNextStep = (field: string, value: any) => {
    setSelection({ ...selection, [field]: value });
    setStep(step + 1);
  };

  const handleToggleTopic = (topic: string) => {
    setSelection(prev => {
      if (topic === 'Whole Course') return { ...prev, topics: prev.topics.includes('Whole Course') ? [] : ['Whole Course'] };
      const newTopics = prev.topics.includes(topic) 
        ? prev.topics.filter(t => t !== topic) 
        : [...prev.topics.filter(t => t !== 'Whole Course'), topic];
      return { ...prev, topics: newTopics };
    });
  };

  const currentSubjects = exams.find(e => e.name === (selection.examType || ''))?.subjects || [];
  const currentTopics = jobTopics[selection.subject] || ['General Practice', 'Previous Year Questions', 'Special Mock Test'];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-6 py-20 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold font-headline mb-4">{t.govjobs} {language === 'en' ? 'Portal' : 'পোর্টাল'}</h1>
          <p className="text-muted-foreground text-lg">{language === 'en' ? 'Specialized mock tests for BCS, Banks, NTRCA, Railway, and more.' : 'বিসিএস, ব্যাংক, এনটিআরসিএ, রেলওয়ে এবং আরও অনেক কিছুর জন্য বিশেষায়িত মক টেস্ট।'}</p>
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
            <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {exams.map((e) => (
                <Card key={e.name} className="rounded-[24px] cursor-pointer hover:border-primary border-2 border-transparent transition-all shadow-lg overflow-hidden group" onClick={() => handleNextStep('examType', e.name)}>
                  <CardContent className="p-8 text-center flex flex-col items-center">
                    <div className="w-14 h-14 bg-muted rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <e.icon className={`w-7 h-7 ${e.color}`} />
                    </div>
                    <h3 className="text-lg font-bold mb-1 leading-tight">{e.name}</h3>
                    <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-tighter">{language === 'en' ? 'Prepare for Success' : 'সাফল্যের প্রস্তুতি'}</p>
                  </CardContent>
                </Card>
              ))}
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <Button variant="ghost" onClick={() => setStep(1)} className="gap-2"><ArrowLeft className="w-4 h-4" /> {t.examTypes}</Button>
              <h2 className="text-2xl font-bold text-center mb-8">{t.selectSubject}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {currentSubjects.map((s) => (
                  <Card key={s} className="rounded-[20px] cursor-pointer border hover:border-accent hover:shadow-xl transition-all" onClick={() => handleNextStep('subject', s)}>
                    <CardContent className="p-6 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <Calculator className="text-accent w-6 h-6" />
                        <span className="font-bold text-lg">{s}</span>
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
              <Button variant="ghost" onClick={() => setStep(2)} className="gap-2"><ArrowLeft className="w-4 h-4" /> {t.selectSubject}</Button>
              <h2 className="text-2xl font-bold text-center mb-8">{t.selectTopic}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Card 
                  className={`rounded-[20px] cursor-pointer border-2 transition-all ${selection.topics.includes('Whole Course') ? 'border-primary bg-primary/5' : 'border-muted'}`}
                  onClick={() => handleToggleTopic('Whole Course')}
                >
                  <CardContent className="p-6 flex items-center gap-4">
                    {selection.topics.includes('Whole Course') ? <CheckSquare className="text-primary" /> : <Square className="text-muted-foreground" />}
                    <span className="font-bold text-xl">{t.fullCourse}</span>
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
              <Button onClick={() => router.push('/exam-hub')} disabled={selection.topics.length === 0} className="w-full h-14 rounded-2xl font-bold shadow-xl">{t.startMock}</Button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
