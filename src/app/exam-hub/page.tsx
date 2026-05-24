"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Slider } from '@/components/ui/slider';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/context/app-context';
import { 
  Clock, 
  CheckCircle, 
  ArrowRight, 
  Check, 
  ChevronLeft, 
  Settings2, 
  FileText, 
  X,
  Camera,
  Orbit,
  LayoutGrid,
  Zap,
  Trophy,
  AlertCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { getQuestionsForSelection } from '@/lib/sample-questions';

export default function ExamHubPage() {
  const { examSelection, examConfig, setExamConfig, language } = useApp();
  
  // State for Exam Setup
  const [phase, setPhase] = useState<'config' | 'ready' | 'exam' | 'result'>('config');
  
  // State for Exam Execution
  const [questions, setQuestions] = useState<any[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [timer, setTimer] = useState(0);
  const [userAnswers, setUserAnswers] = useState<(number | string | null)[]>([]);
  const [userImages, setUserImages] = useState<(string | null)[]>([]);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (phase === 'exam' && timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
      return () => clearInterval(interval);
    } else if (phase === 'exam' && timer === 0) {
      setPhase('result');
    }
  }, [phase, timer]);

  const handleStartExam = () => {
    let baseQuestions = [];
    if (examSelection) {
      baseQuestions = getQuestionsForSelection(examSelection.category, examSelection.subject);
    }
    
    const finalQuestions = [...baseQuestions];
    
    // Improved generator for when the library is exhausted
    while (finalQuestions.length < examConfig.count) {
      const idx = finalQuestions.length + 1;
      const subj = examSelection?.subject || 'General';
      
      finalQuestions.push({
        id: `ai-${finalQuestions.length}`,
        q: examConfig.mode === 'MCQ' 
          ? `[AI Practice] Which of the following is a fundamental principle of ${subj} as discussed in lesson #${idx}?`
          : `[AI Practice] Elaborate on the historical development and current practical applications of ${subj} in the context of advanced studies.`,
        options: examConfig.mode === 'MCQ' ? ["The First Principle", "The Second Principle", "Both A and B", "None of the above"] : [],
        correct: 2,
        correctAnswer: `A comprehensive answer for ${subj} would include a detailed analysis of theoretical frameworks, practical implementations, and future implications as covered in the standard syllabus.`,
        explanation: `EduOrbit AI Suggestion: Focus on the core definitions and application-based theories for ${subj} to master this topic.`,
        topic: subj
      });
    }

    setQuestions(finalQuestions.slice(0, examConfig.count));
    setUserAnswers(new Array(examConfig.count).fill(null));
    setUserImages(new Array(examConfig.count).fill(null));
    setTimer(examConfig.timeLimit * 60);
    setPhase('exam');
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const newImages = [...userImages];
        newImages[currentQuestion] = reader.result as string;
        setUserImages(newImages);
      };
      reader.readAsDataURL(file);
    }
  };

  const answeredCount = userAnswers.filter(a => a !== null && a !== '').length;

  const calculateScore = () => {
    if (examConfig.mode !== 'MCQ') return null;
    let score = 0;
    questions.forEach((q, i) => {
      if (userAnswers[i] === q.correct) score++;
    });
    return score;
  };

  if (phase === 'config') {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container mx-auto px-6 py-12 max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-primary/10 p-4 rounded-3xl shadow-inner backdrop-blur-md relative">
                <Settings2 className="w-10 h-10 text-primary" />
                <Zap className="absolute -top-1 -right-1 w-5 h-5 text-yellow-500 animate-pulse" />
              </div>
              <div>
                <h1 className="text-4xl font-bold font-headline">{language === 'en' ? 'Session Configuration' : 'সেশন কনফিগারেশন'}</h1>
                <p className="text-muted-foreground text-lg">
                  {examSelection ? `${examSelection.category} > ${examSelection.subject}` : (language === 'en' ? 'Voice-enabled practice setup' : 'ভয়েস-চালিত প্র্যাকটিস সেটআপ')}
                </p>
              </div>
            </div>

            <Card className="rounded-[40px] border-none shadow-2xl glass overflow-hidden">
              <CardContent className="p-10 space-y-10">
                <section>
                  <Label className="text-xl font-bold mb-6 block">{language === 'en' ? 'Assessment Type' : 'মূল্যায়নের ধরন'}</Label>
                  <div className="grid grid-cols-2 gap-6">
                    <motion.div whileHover={{ scale: 1.02 }} 
                      onClick={() => setExamConfig({ mode: 'MCQ' })}
                      className={cn(
                        "flex flex-col items-center gap-4 p-8 rounded-[32px] border-2 transition-all cursor-pointer relative",
                        examConfig.mode === 'MCQ' ? "border-primary bg-primary/5 shadow-xl" : "border-muted hover:border-primary/30"
                      )}>
                      <CheckCircle className={cn("w-10 h-10 mb-3", examConfig.mode === 'MCQ' ? "text-primary" : "text-muted-foreground")} />
                      <span className="font-bold text-2xl">MCQ Mode</span>
                    </motion.div>
                    
                    <motion.div whileHover={{ scale: 1.02 }} 
                      onClick={() => setExamConfig({ mode: 'Written' })}
                      className={cn(
                        "flex flex-col items-center gap-4 p-8 rounded-[32px] border-2 transition-all cursor-pointer relative",
                        examConfig.mode === 'Written' ? "border-primary bg-primary/5 shadow-xl" : "border-muted hover:border-primary/30"
                      )}>
                      <FileText className={cn("w-10 h-10 mb-3", examConfig.mode === 'Written' ? "text-primary" : "text-muted-foreground")} />
                      <span className="font-bold text-2xl">Written Mode</span>
                    </motion.div>
                  </div>
                </section>

                <section>
                  <div className="flex justify-between items-center mb-6">
                    <Label className="text-xl font-bold">{language === 'en' ? 'Number of Questions' : 'প্রশ্নের সংখ্যা'}</Label>
                    <span className="bg-primary text-white px-6 py-1.5 rounded-full font-bold text-lg">{examConfig.count}</span>
                  </div>
                  <Slider value={[examConfig.count]} min={5} max={50} step={5} onValueChange={(val) => setExamConfig({ count: val[0] })} />
                </section>

                <section>
                  <div className="flex justify-between items-center mb-6">
                    <Label className="text-xl font-bold">{language === 'en' ? 'Time Limit (Minutes)' : 'সময় সীমা (মিনিট)'}</Label>
                    <span className="bg-accent text-white px-6 py-1.5 rounded-full font-bold text-lg">{examConfig.timeLimit}m</span>
                  </div>
                  <Slider value={[examConfig.timeLimit]} min={5} max={120} step={5} onValueChange={(val) => setExamConfig({ timeLimit: val[0] })} />
                </section>

                <Button onClick={handleStartExam} className="w-full h-16 rounded-[24px] text-xl font-bold shadow-2xl shadow-primary/30">
                  {language === 'en' ? 'Launch Session' : 'সেশন শুরু করুন'} <ArrowRight className="ml-2 w-6 h-6" />
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </main>
      </div>
    );
  }

  if (phase === 'result') {
    const score = calculateScore();
    const percentage = score !== null ? Math.round((score / questions.length) * 100) : null;

    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <main className="flex-1 container mx-auto px-6 py-12 max-w-4xl">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-8">
            <Card className="rounded-[40px] shadow-2xl overflow-hidden border-none glass p-12 text-center">
              <div className={cn(
                "w-24 h-24 rounded-[32px] flex items-center justify-center mx-auto mb-6",
                score !== null && percentage !== null && percentage >= 70 ? "bg-green-100 text-green-600" : "bg-primary/10 text-primary"
              )}>
                {score !== null ? <Trophy className="w-12 h-12" /> : <CheckCircle className="w-12 h-12" />}
              </div>
              <h2 className="text-5xl font-bold mb-2 font-headline">{language === 'en' ? 'Exam Completed' : 'পরীক্ষা সম্পন্ন'}</h2>
              {score !== null && (
                <div className="mb-8">
                  <p className="text-2xl font-bold text-muted-foreground">{language === 'en' ? 'Your Score' : 'আপনার স্কোর'}: <span className="text-primary">{score} / {questions.length}</span></p>
                  <div className="max-w-xs mx-auto mt-4">
                    <Progress value={percentage!} className="h-3" />
                  </div>
                </div>
              )}
              <p className="text-muted-foreground mb-8 text-lg">{language === 'en' ? 'Your responses have been processed. Review the detailed answers below.' : 'আপনার উত্তরগুলো প্রসেস করা হয়েছে। নিচে বিস্তারিত উত্তরগুলো দেখুন।'}</p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="rounded-2xl h-12 px-8 font-bold" onClick={() => setPhase('config')}>{language === 'en' ? 'Start New Practice' : 'নতুন প্র্যাকটিস শুরু করুন'}</Button>
                <Button variant="outline" className="rounded-2xl h-12 px-8 font-bold" onClick={() => window.location.href='/dashboard/student'}>{language === 'en' ? 'Back to Dashboard' : 'ড্যাশবোর্ডে ফিরে যান'}</Button>
              </div>
            </Card>

            <div className="space-y-6">
              <h3 className="text-2xl font-bold font-headline flex items-center gap-2">
                <LayoutGrid className="text-primary w-6 h-6" /> {language === 'en' ? 'Detailed Review' : 'বিস্তারিত রিভিউ'}
              </h3>
              
              <div className="grid gap-6">
                {questions.map((q, i) => {
                  const isCorrect = examConfig.mode === 'MCQ' && userAnswers[i] === q.correct;
                  const isWrong = examConfig.mode === 'MCQ' && userAnswers[i] !== null && userAnswers[i] !== q.correct;
                  
                  return (
                    <Card key={i} className="rounded-[32px] border-none shadow-lg overflow-hidden glass">
                      <CardHeader className="pb-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex gap-4">
                             <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center font-bold text-sm shrink-0">{i + 1}</div>
                             <CardTitle className="text-xl font-body leading-tight">{q.q}</CardTitle>
                          </div>
                          {examConfig.mode === 'MCQ' && (
                            <div className={cn(
                              "px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider",
                              isCorrect ? "bg-green-100 text-green-700" : (userAnswers[i] === null ? "bg-muted text-muted-foreground" : "bg-red-100 text-red-700")
                            )}>
                              {isCorrect ? (language === 'en' ? "Correct" : "সঠিক") : (userAnswers[i] === null ? (language === 'en' ? "Skipped" : "বাদ দেওয়া") : (language === 'en' ? "Incorrect" : "ভুল"))}
                            </div>
                          )}
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {examConfig.mode === 'MCQ' ? (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {q.options.map((opt: string, idx: number) => (
                              <div 
                                key={idx}
                                className={cn(
                                  "p-4 rounded-2xl border-2 flex items-center gap-3 text-sm",
                                  idx === q.correct ? "border-green-500 bg-green-50" : 
                                  idx === userAnswers[i] ? "border-red-500 bg-red-50" : "border-muted opacity-60"
                                )}
                              >
                                <div className={cn(
                                  "w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-bold",
                                  idx === q.correct ? "bg-green-500 text-white" : "bg-muted text-muted-foreground"
                                )}>
                                  {String.fromCharCode(65 + idx)}
                                </div>
                                <span className={cn("font-medium", idx === q.correct ? "text-green-700" : "")}>{opt}</span>
                                {idx === q.correct && <Check className="w-4 h-4 text-green-600 ml-auto" />}
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="space-y-4">
                            <div className="bg-muted/30 p-4 rounded-2xl">
                              <p className="text-xs font-bold text-muted-foreground mb-2 uppercase">{language === 'en' ? 'Your Answer' : 'আপনার উত্তর'}:</p>
                              <p className="text-sm italic">{userAnswers[i] || (language === 'en' ? "No answer provided." : "কোন উত্তর দেওয়া হয়নি।")}</p>
                              {userImages[i] && (
                                <div className="mt-3">
                                  <img src={userImages[i]!} alt="Handwritten Answer" className="max-h-40 rounded-lg shadow-sm" />
                                </div>
                              )}
                            </div>
                            <div className="bg-green-50 border border-green-100 p-4 rounded-2xl">
                              <p className="text-xs font-bold text-green-600 mb-2 uppercase">{language === 'en' ? 'Expected Answer / Explanation' : 'প্রত্যাশিত উত্তর / ব্যাখ্যা'}:</p>
                              <p className="text-sm text-green-800">{q.correctAnswer || (language === 'en' ? "A complete explanation including key formulas and concepts will be evaluated by AI." : "মূল সূত্র ও কনসেপ্টসহ একটি পূর্ণাঙ্গ ব্যাখ্যা এআই দ্বারা মূল্যায়ন করা হবে।")}</p>
                            </div>
                          </div>
                        )}
                        
                        {(q.explanation || q.topic) && (
                          <div className="flex gap-3 bg-blue-50/50 p-4 rounded-2xl border border-blue-100">
                            <AlertCircle className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                            <div>
                              <p className="text-xs font-bold text-blue-600 mb-1 uppercase">Study Tip {q.topic ? `[${q.topic}]` : ""}</p>
                              <p className="text-sm text-blue-900">{q.explanation || (language === 'en' ? "Focus on the fundamental principles of this concept to improve your accuracy." : "নির্ভুলতা বাড়াতে এই কনসেপ্টের মূল নীতিগুলোর দিকে মনোযোগ দিন।")}</p>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <nav className="glass sticky top-0 border-b px-6 py-4 flex items-center justify-between z-50">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Orbit className="w-6 h-6 text-primary animate-spin-slow" />
            <span className="font-bold text-xl text-primary font-headline">EduOrbit Engine</span>
          </div>
          <div className="px-4 py-1 bg-primary/10 rounded-full text-xs font-bold text-primary">{examSelection?.subject || 'Practice'}</div>
        </div>
        <div className="flex items-center gap-8">
          <div className={cn("flex items-center gap-3 font-mono font-bold text-2xl px-4 py-1.5 rounded-2xl bg-muted")}>
             <Clock className="w-6 h-6 text-accent" /> {formatTime(timer)}
          </div>
          <Button variant="destructive" className="rounded-xl h-12 px-6 font-bold" onClick={() => setPhase('result')}>{language === 'en' ? 'Submit' : 'জমা দিন'}</Button>
        </div>
      </nav>

      <main className="flex-1 container mx-auto px-6 py-10">
        <div className="flex flex-col lg:flex-row gap-10">
          <div className="flex-1 space-y-8">
            <div className="space-y-3">
              <div className="flex justify-between text-sm font-bold text-muted-foreground px-1">
                <span>{language === 'en' ? 'Progress' : 'অগ্রগতি'}</span>
                <span>{Math.round(((currentQuestion + 1) / questions.length) * 100)}%</span>
              </div>
              <Progress value={((currentQuestion + 1) / questions.length) * 100} className="h-3 rounded-full" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div key={currentQuestion} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <Card className="p-10 glass rounded-[40px] shadow-2xl min-h-[450px] border-none">
                  <h2 className="text-3xl font-bold font-body leading-tight mb-12">{questions[currentQuestion]?.q}</h2>
                  
                  {examConfig.mode === 'MCQ' ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {questions[currentQuestion]?.options?.map((opt: string, i: number) => (
                        <button
                          key={i}
                          onClick={() => {
                            const newAns = [...userAnswers];
                            newAns[currentQuestion] = i;
                            setUserAnswers(newAns);
                          }}
                          className={cn(
                            "flex items-center p-6 rounded-[28px] border-2 text-left transition-all group",
                            userAnswers[currentQuestion] === i ? 'border-primary bg-primary/5' : 'border-muted glass hover:border-primary/50'
                          )}
                        >
                          <div className={cn(
                            "w-10 h-10 rounded-2xl flex items-center justify-center font-bold mr-5 transition-colors", 
                            userAnswers[currentQuestion] === i ? 'bg-primary text-white' : 'bg-muted group-hover:bg-primary/20 group-hover:text-primary'
                          )}>
                            {String.fromCharCode(65 + i)}
                          </div>
                          <span className="text-xl font-bold">{opt}</span>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-8">
                      <Textarea 
                        placeholder={language === 'en' ? "Type your answer here..." : "আপনার উত্তর এখানে লিখুন..."}
                        className="min-h-[250px] rounded-[32px] p-8 text-xl border-2 glass shadow-inner"
                        value={userAnswers[currentQuestion] as string || ''}
                        onChange={(e) => {
                          const newAns = [...userAnswers];
                          newAns[currentQuestion] = e.target.value;
                          setUserAnswers(newAns);
                        }}
                      />
                      <div className="flex items-center justify-between">
                        <Button variant="outline" onClick={() => fileInputRef.current?.click()} className="rounded-full gap-3 h-12 px-6 border-2">
                          <Camera className="w-5 h-5 text-primary" /> {language === 'en' ? 'Upload Handwriting Photo' : 'হাতের লেখার ছবি আপলোড করুন'}
                        </Button>
                        <input type="file" className="hidden" ref={fileInputRef} accept="image/*" onChange={handleImageUpload} />
                        {userImages[currentQuestion] && <div className="text-sm font-bold text-green-600 flex items-center gap-2"><Check className="w-4 h-4" /> {language === 'en' ? 'Image Uploaded' : 'ছবি আপলোড হয়েছে'}</div>}
                      </div>
                    </div>
                  )}
                </Card>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-between pt-4">
              <Button variant="outline" onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))} disabled={currentQuestion === 0} className="rounded-full px-10 h-14 font-bold border-2">
                <ChevronLeft className="w-6 h-6 mr-2" /> {language === 'en' ? 'Previous' : 'পূর্ববর্তী'}
              </Button>
              <Button 
                onClick={() => {
                  if (currentQuestion + 1 < questions.length) setCurrentQuestion(prev => prev + 1);
                  else setPhase('result');
                }} 
                className="rounded-full px-12 h-16 text-xl font-bold shadow-2xl"
              >
                {currentQuestion + 1 === questions.length ? (language === 'en' ? "Finish Exam" : "পরীক্ষা শেষ করুন") : (language === 'en' ? "Next Question" : "পরবর্তী প্রশ্ন")} <ArrowRight className="w-6 h-6 ml-2" />
              </Button>
            </div>
          </div>

          <aside className="w-full lg:w-80 shrink-0">
            <Card className="rounded-[32px] glass sticky top-28 border-none shadow-xl overflow-hidden">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-2 mb-1">
                  <LayoutGrid className="w-5 h-5 text-primary" />
                  <CardTitle className="text-lg font-headline">{language === 'en' ? 'Question Navigator' : 'প্রশ্ন নেভিগেটর'}</CardTitle>
                </div>
                <CardDescription className="flex justify-between items-center">
                  <span>{language === 'en' ? 'Answered' : 'উত্তর দেওয়া হয়েছে'}: {answeredCount}/{questions.length}</span>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-5 gap-2.5">
                  {questions.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentQuestion(i)}
                      className={cn(
                        "w-full aspect-square rounded-xl font-bold text-sm transition-all flex items-center justify-center relative shadow-sm border-2",
                        currentQuestion === i 
                          ? "bg-primary text-white border-primary ring-4 ring-primary/20 scale-110 z-10" 
                          : (userAnswers[i] !== null && userAnswers[i] !== '') || userImages[i] !== null
                            ? "bg-green-100 text-green-700 border-green-200"
                            : "bg-muted/50 text-muted-foreground border-transparent hover:border-primary/30"
                      )}
                    >
                      {i + 1}
                      {((userAnswers[i] !== null && userAnswers[i] !== '') || userImages[i] !== null) && currentQuestion !== i && (
                        <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center text-white border border-white">
                          <Check className="w-2.5 h-2.5" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>
      </main>
    </div>
  );
}
